import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { computeTotals, findVariant } from '../../shared/pricing.js'

const CartCtx = createContext(null)
const LS = 'ronda.cart.v1'
const initial = { items: [], coupon: '', delivery: { mode: 'envio', cp: '' } }

export function CartProvider({ products, children }) {
  const [state, setState] = useState(() => {
    try { return { ...initial, ...JSON.parse(localStorage.getItem(LS)) } } catch { return initial }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => { localStorage.setItem(LS, JSON.stringify(state)) }, [state])

  const byId = useMemo(() => Object.fromEntries(products.map(p => [p.id, p])), [products])
  const stockOf = (pid, vid) => findVariant(byId[pid], vid)?.stock ?? 0

  const add = (productId, variantId, qty = 1) => {
    const max = stockOf(productId, variantId)
    setState(s => {
      const key = `${productId}:${variantId}`
      const ex = s.items.find(i => i.key === key)
      const items = ex
        ? s.items.map(i => (i.key === key ? { ...i, qty: Math.min(max, i.qty + qty) } : i))
        : [...s.items, { key, productId, variantId, qty: Math.min(max, qty) }]
      return { ...s, items }
    })
    setOpen(true) // el drawer abierto funciona como confirmación
  }
  const setQty = (key, qty) => setState(s => ({
    ...s,
    items: s.items
      .map(i => (i.key === key ? { ...i, qty: Math.max(0, Math.min(stockOf(i.productId, i.variantId), qty)) } : i))
      .filter(i => i.qty > 0)
  }))
  const remove = key => setState(s => ({ ...s, items: s.items.filter(i => i.key !== key) }))
  const clear = () => setState(s => ({ ...s, items: [], coupon: '' }))
  const setCoupon = coupon => setState(s => ({ ...s, coupon }))
  const setDelivery = d => setState(s => ({ ...s, delivery: { ...s.delivery, ...d } }))

  const lines = state.items.map(i => ({ ...i, product: byId[i.productId] })).filter(i => i.product)
  const totals = computeTotals(lines, { coupon: state.coupon, delivery: state.delivery })
  const count = lines.reduce((s, l) => s + l.qty, 0)

  const value = { ...state, lines, totals, count, open, setOpen, add, setQty, remove, clear, setCoupon, setDelivery, stockOf }
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)
