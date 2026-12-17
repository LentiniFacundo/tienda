import { Router } from 'express'
import crypto from 'node:crypto'
import Product from '../models/Product.js'
import Order from '../models/Order.js'
import { computeTotals, findVariant } from '../../../shared/pricing.js'
import { mp } from '../mercadopago.js'

const r = Router()
const newCode = () => 'RD-' + crypto.randomBytes(3).toString('hex').toUpperCase()

// POST /api/checkout
// body: { items:[{productId, variantId, qty}], customer:{name,email,phone,dni}, delivery:{mode,cp,address,city,province,notes}, coupon }
// Crea la orden (pending) y una preferencia de Checkout Pro. Los precios SIEMPRE se recalculan acá.
r.post('/', async (req, res) => {
  const { items = [], customer = {}, delivery = {}, coupon = '' } = req.body || {}
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'El carrito está vacío' })
  if (!customer.name || !/^\S+@\S+\.\S+$/.test(customer.email || '')) return res.status(400).json({ error: 'Completá nombre y email' })
  if (!['envio', 'retiro'].includes(delivery.mode)) return res.status(400).json({ error: 'Elegí envío o retiro' })
  if (delivery.mode === 'envio' && (!delivery.address || !delivery.cp)) return res.status(400).json({ error: 'Completá la dirección de envío' })

  const products = await Product.find({ slug: { $in: items.map(i => i.productId) }, active: true }).lean()
  const lines = []
  for (const i of items) {
    const product = products.find(p => p.slug === i.productId)
    const qty = Math.floor(Number(i.qty))
    const v = findVariant(product, i.variantId)
    if (!product || !v || !(qty > 0)) return res.status(400).json({ error: 'Producto inválido en el carrito' })
    if (v.stock < qty) return res.status(409).json({ error: `Sin stock suficiente de ${product.name} (${v.label})` })
    lines.push({ product, variantId: v.id, qty })
  }

  const t = computeTotals(lines, { coupon, delivery })
  if (delivery.mode === 'envio' && !t.quote?.ok) return res.status(400).json({ error: t.quote?.error || 'Código postal inválido' })

  const order = await Order.create({
    code: newCode(),
    customer,
    delivery: { ...delivery, zone: t.quote?.zone },
    items: t.lines.map(l => ({
      productId: l.product.slug,
      variantId: l.variantId,
      name: l.product.name,
      variant: l.product.optionName ? findVariant(l.product, l.variantId)?.label : null,
      qty: l.qty,
      price: l.price
    })),
    subtotal: t.subtotal,
    discount: t.discount,
    coupon: t.coupon.ok ? t.coupon.code : null,
    shipping: t.shipping,
    total: t.total
  })

  // Mercado Pago no admite ítems negativos: si hay descuento mandamos un ítem resumen.
  const mpItems = t.discount > 0
    ? [{ id: order.code, title: `Compra en Ronda · ${order.code}`, description: order.items.map(i => `${i.qty}x ${i.name}`).join(', ').slice(0, 250), quantity: 1, unit_price: t.subtotal - t.discount, currency_id: 'ARS' }]
    : order.items.map(i => ({ id: `${i.productId}:${i.variantId}`, title: i.variant ? `${i.name} (${i.variant})` : i.name, quantity: i.qty, unit_price: i.price, currency_id: 'ARS' }))

  const front = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '')
  const api = (process.env.PUBLIC_API_URL || '').replace(/\/$/, '')
  const body = {
    items: mpItems,
    payer: { name: customer.name, email: customer.email },
    external_reference: order.code,
    statement_descriptor: 'RONDA MATES',
    back_urls: {
      success: `${front}/#/pago/exito`,
      pending: `${front}/#/pago/pendiente`,
      failure: `${front}/#/pago/error`
    },
    payment_methods: { installments: 3 },
    metadata: { order_code: order.code }
  }
  if (t.shipping > 0) body.shipments = { cost: t.shipping, mode: 'not_specified' }
  if (front.startsWith('https://')) body.auto_return = 'approved' // MP exige https para auto_return
  if (api.startsWith('https://')) body.notification_url = `${api}/api/webhooks/mercadopago`

  try {
    const pref = await mp().preference.create({ body, requestOptions: { idempotencyKey: order.code } })
    order.preferenceId = pref.id
    await order.save()
    res.status(201).json({ orderId: order.code, preferenceId: pref.id, init_point: pref.init_point, sandbox_init_point: pref.sandbox_init_point })
  } catch (e) {
    console.error('Error creando preferencia MP:', e?.message || e)
    order.status = 'cancelled'
    await order.save()
    res.status(502).json({ error: 'No pudimos iniciar el pago con Mercado Pago. Probá de nuevo en unos minutos.' })
  }
})

export default r
