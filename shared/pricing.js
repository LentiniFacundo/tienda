// Reglas de precios compartidas por el front y el servidor (el servidor SIEMPRE recalcula).

export const FREE_SHIPPING_FROM = 60000
export const STORE = {
  name: 'Ronda',
  pickupAddress: 'Defensa 1180, San Telmo, CABA',
  pickupHours: 'Mar a Dom · 11 a 19 h'
}

export const COUPONS = {
  BIENVENIDA10: { type: 'percent', value: 10, label: '10% off en tu primera compra' },
  RONDA5000: { type: 'fixed', value: 5000, min: 40000, label: '$5.000 off en compras desde $40.000' }
}

// Zonas por código postal (acepta CP de 4 dígitos "1425" o CPA "C1425ABC").
export function shippingQuote(cpRaw) {
  const raw = String(cpRaw || '').trim().toUpperCase()
  const digits = raw.match(/\d{4}/)?.[0]
  if (!digits) return { ok: false, error: 'Ingresá un código postal válido (ej: 1425)' }
  const n = Number(digits)
  if (n < 1000) return { ok: false, error: 'Código postal inválido' }
  if (raw.startsWith('C') || n <= 1499) return { ok: true, zone: 'CABA', cost: 3500, days: '24 a 48 h hábiles' }
  if (n <= 1999) return { ok: true, zone: 'GBA', cost: 5200, days: '2 a 3 días hábiles' }
  if (n >= 8300) return { ok: true, zone: 'Patagonia', cost: 9900, days: '5 a 8 días hábiles' }
  return { ok: true, zone: 'Interior', cost: 7400, days: '3 a 6 días hábiles' }
}

export function findVariant(product, variantId) {
  return product?.variants?.find(v => v.id === variantId) || null
}

export function unitPrice(product, variantId) {
  const v = findVariant(product, variantId)
  return product.price + (v?.priceDelta || 0)
}

export function applyCoupon(code, subtotal) {
  const key = String(code || '').trim().toUpperCase()
  if (!key) return { ok: false, discount: 0 }
  const c = COUPONS[key]
  if (!c) return { ok: false, discount: 0, error: 'Cupón inválido' }
  if (c.min && subtotal < c.min) return { ok: false, discount: 0, error: `Válido en compras desde $${c.min.toLocaleString('es-AR')}` }
  const discount = c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : Math.min(c.value, subtotal)
  return { ok: true, code: key, discount, label: c.label }
}

// items: [{ product, variantId, qty }]
// delivery: { mode: 'envio' | 'retiro', cp }
export function computeTotals(items, { coupon, delivery } = {}) {
  const lines = items
    .filter(i => i.product)
    .map(i => {
      const price = unitPrice(i.product, i.variantId)
      return { ...i, price, total: price * i.qty }
    })
  const subtotal = lines.reduce((s, l) => s + l.total, 0)
  const c = applyCoupon(coupon, subtotal)
  const afterDiscount = subtotal - c.discount
  let shipping = 0
  let quote = null
  if (delivery?.mode === 'envio') {
    quote = delivery.cp ? shippingQuote(delivery.cp) : null
    if (quote?.ok) shipping = afterDiscount >= FREE_SHIPPING_FROM ? 0 : quote.cost
  }
  return {
    lines,
    subtotal,
    coupon: c,
    discount: c.discount,
    shipping,
    quote,
    freeShipping: afterDiscount >= FREE_SHIPPING_FROM,
    missingForFree: Math.max(0, FREE_SHIPPING_FROM - afterDiscount),
    total: afterDiscount + shipping
  }
}
