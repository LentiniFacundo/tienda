import Product from './models/Product.js'
import Order from './models/Order.js'
import { mp } from './mercadopago.js'

const MAP = {
  approved: 'paid',
  authorized: 'pending',
  in_process: 'pending',
  in_mediation: 'pending',
  pending: 'pending',
  rejected: 'rejected',
  cancelled: 'rejected',
  refunded: 'cancelled',
  charged_back: 'cancelled'
}

async function moveStock(order, sign) {
  for (const it of order.items) {
    const filter = { slug: it.productId, variants: { $elemMatch: { id: it.variantId, ...(sign < 0 ? { stock: { $gte: it.qty } } : {}) } } }
    const r = await Product.updateOne(filter, { $inc: { 'variants.$.stock': sign * it.qty } })
    if (sign < 0 && r.modifiedCount === 0) console.warn(`⚠ Sin stock para ${it.productId}/${it.variantId} en la orden ${order.code} (revisar a mano)`)
  }
}

// Consulta el pago en Mercado Pago (fuente de verdad) y actualiza la orden. Idempotente.
export async function syncPayment(paymentId) {
  const p = await mp().payment.get({ id: paymentId })
  const order = await Order.findOne({ code: p.external_reference })
  if (!order) return null
  const next = MAP[p.status] || 'pending'

  // no pisar estados logísticos posteriores al pago
  if (!(['shipped', 'delivered'].includes(order.status) && next === 'paid')) order.status = next
  order.payment = {
    id: String(p.id),
    status: p.status,
    statusDetail: p.status_detail,
    method: [p.payment_type_id, p.payment_method_id].filter(Boolean).join(' · '),
    at: p.date_approved || p.date_created
  }

  // descuenta stock una sola vez cuando se aprueba; lo devuelve si se reintegra
  if (next === 'paid' && !order.stockApplied) { await moveStock(order, -1); order.stockApplied = true }
  if (next === 'cancelled' && order.stockApplied) { await moveStock(order, +1); order.stockApplied = false }

  await order.save()
  return order
}
