// Capa de datos. Si VITE_API_URL está definido habla con el servidor (Express + MongoDB + Mercado Pago).
// Si no, funciona en MODO DEMO: catálogo local, stock y órdenes en localStorage, pago simulado.
import { PRODUCTS } from '../../shared/products.js'
import { computeTotals, findVariant } from '../../shared/pricing.js'

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const DEMO = !API

const LS_STOCK = 'ronda.stock.v1'
const LS_ORDERS = 'ronda.orders.v1'
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const delay = (ms = 250) => new Promise(r => setTimeout(r, ms))

async function http(path, opts = {}) {
  const res = await fetch(API + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`)
  return data
}

// ---------- Productos ----------
function demoProducts() {
  const stock = read(LS_STOCK, {})
  return PRODUCTS.map(p => ({
    ...p,
    variants: p.variants.map(v => ({ ...v, stock: stock[`${p.id}:${v.id}`] ?? v.stock }))
  }))
}

export async function getProducts() {
  if (DEMO) return demoProducts()
  return http('/api/products')
}

export async function updateStock(productId, variantId, stock, pin) {
  if (DEMO) {
    const s = read(LS_STOCK, {})
    s[`${productId}:${variantId}`] = Math.max(0, Number(stock) || 0)
    write(LS_STOCK, s)
    return demoProducts()
  }
  await http(`/api/products/${productId}/stock`, { method: 'PATCH', body: { variantId, stock: Number(stock) }, headers: { 'x-admin-pin': pin } })
  return getProducts()
}

// ---------- Checkout ----------
// payload: { items:[{productId, variantId, qty}], customer, delivery, coupon }
// Devuelve { orderId, redirectUrl } — en modo real redirectUrl es el init_point de Mercado Pago.
export async function createCheckout(payload) {
  if (!DEMO) {
    const r = await http('/api/checkout', { method: 'POST', body: payload })
    return { orderId: r.orderId, redirectUrl: r.init_point }
  }
  await delay(500)
  const products = demoProducts()
  const items = payload.items.map(i => ({ ...i, product: products.find(p => p.id === i.productId) }))
  for (const i of items) {
    const v = findVariant(i.product, i.variantId)
    if (!v || v.stock < i.qty) throw new Error(`Sin stock suficiente de ${i.product?.name || 'un producto'}`)
  }
  const t = computeTotals(items, { coupon: payload.coupon, delivery: payload.delivery })
  const id = 'RD-' + Date.now().toString(36).toUpperCase().slice(-6)
  const order = {
    id,
    createdAt: new Date().toISOString(),
    status: 'pending',
    customer: payload.customer,
    delivery: payload.delivery,
    items: t.lines.map(l => ({
      productId: l.product.id, variantId: l.variantId, name: l.product.name,
      variant: l.product.optionName ? findVariant(l.product, l.variantId)?.label : null,
      qty: l.qty, price: l.price
    })),
    subtotal: t.subtotal, discount: t.discount, coupon: t.coupon.ok ? t.coupon.code : null,
    shipping: t.shipping, total: t.total, payment: null
  }
  write(LS_ORDERS, [order, ...read(LS_ORDERS, [])])
  return { orderId: id, redirectUrl: `#/mp/${id}` }
}

// Simula la notificación (webhook) de Mercado Pago en modo demo.
export async function demoResolvePayment(orderId, result) {
  await delay(700)
  const orders = read(LS_ORDERS, [])
  const o = orders.find(x => x.id === orderId)
  if (!o) throw new Error('Orden no encontrada')
  const status = { approved: 'paid', pending: 'pending', rejected: 'rejected' }[result]
  if (o.status !== 'paid' && status === 'paid') {
    const stock = read(LS_STOCK, {})
    const base = demoProducts()
    for (const it of o.items) {
      const v = findVariant(base.find(p => p.id === it.productId), it.variantId)
      const key = `${it.productId}:${it.variantId}`
      stock[key] = Math.max(0, (stock[key] ?? v?.stock ?? 0) - it.qty)
    }
    write(LS_STOCK, stock)
  }
  o.status = status
  o.payment = { id: 'TEST-' + Math.floor(Math.random() * 1e9), status: result, method: 'Tarjeta de prueba', at: new Date().toISOString() }
  write(LS_ORDERS, orders)
  return o
}

// ---------- Órdenes ----------
// paymentId: el payment_id que Mercado Pago agrega a la back_url. El servidor lo usa para
// verificar el pago contra la API de MP si el webhook todavía no llegó.
export async function getOrder(id, paymentId) {
  if (DEMO) return read(LS_ORDERS, []).find(o => o.id === id) || null
  const qs = paymentId ? `?payment_id=${encodeURIComponent(paymentId)}` : ''
  return http(`/api/orders/${encodeURIComponent(id)}${qs}`).catch(() => null)
}

export async function listOrders(pin) {
  if (DEMO) return read(LS_ORDERS, [])
  return http('/api/orders', { headers: { 'x-admin-pin': pin } })
}

export async function updateOrderStatus(id, status, pin) {
  if (DEMO) {
    const orders = read(LS_ORDERS, [])
    const o = orders.find(x => x.id === id)
    if (o) o.status = status
    write(LS_ORDERS, orders)
    return orders
  }
  await http(`/api/orders/${id}`, { method: 'PATCH', body: { status }, headers: { 'x-admin-pin': pin } })
  return listOrders(pin)
}

export function resetDemo() {
  localStorage.removeItem(LS_STOCK)
  localStorage.removeItem(LS_ORDERS)
  localStorage.removeItem('ronda.cart.v1')
}
