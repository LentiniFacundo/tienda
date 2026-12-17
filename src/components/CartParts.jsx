import { useState } from 'react'
import { useCart } from '../lib/cart.jsx'
import { applyCoupon, shippingQuote, FREE_SHIPPING_FROM, STORE } from '../../shared/pricing.js'
import { money } from '../lib/format.js'
import { TagIcon, TruckIcon, StoreIcon } from './Icons.jsx'

export function QtyStepper({ value, max, onChange, small }) {
  const b = small ? 'h-8 w-8' : 'h-11 w-11'
  return (
    <div className="inline-flex items-center rounded-full border border-ink/15 bg-cream">
      <button type="button" className={`${b} rounded-full text-lg hover:bg-ink/5`} onClick={() => onChange(value - 1)} aria-label="Restar">−</button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button type="button" className={`${b} rounded-full text-lg hover:bg-ink/5 disabled:opacity-30`} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="Sumar">+</button>
    </div>
  )
}

export function FreeShippingBar() {
  const { totals } = useCart()
  const pct = Math.min(100, ((FREE_SHIPPING_FROM - totals.missingForFree) / FREE_SHIPPING_FROM) * 100)
  return (
    <div className="rounded-2xl bg-yerba/[.07] p-3 text-sm">
      <p>{totals.freeShipping ? <b className="text-yerba">¡Tenés envío gratis!</b> : <>Te faltan <b>{money(totals.missingForFree)}</b> para el envío gratis</>}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-yerba transition-all" style={{ width: pct + '%' }} /></div>
    </div>
  )
}

export function DeliveryPicker() {
  const { delivery, setDelivery, totals } = useCart()
  const [cp, setCp] = useState(delivery.cp)
  const [err, setErr] = useState('')
  const calc = e => {
    e.preventDefault()
    const q = shippingQuote(cp)
    if (!q.ok) return setErr(q.error)
    setErr(''); setDelivery({ cp, mode: 'envio' })
  }
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        {[['envio', 'Envío a domicilio', TruckIcon], ['retiro', 'Retiro en local', StoreIcon]].map(([m, l, I]) => (
          <button key={m} type="button" onClick={() => setDelivery({ mode: m })}
            className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm font-medium transition ${delivery.mode === m ? 'border-yerba bg-yerba text-cream' : 'border-ink/15 hover:border-ink/40'}`}>
            <I /> {l}
          </button>
        ))}
      </div>
      {delivery.mode === 'envio' ? (
        <form onSubmit={calc} className="flex gap-2">
          <input className="input py-2.5" value={cp} onChange={e => setCp(e.target.value)} placeholder="Código postal (ej: 1425)" aria-label="Código postal" maxLength={8} />
          <button className="btn-ghost shrink-0 px-4 py-2.5 text-sm">Calcular</button>
        </form>
      ) : (
        <p className="rounded-2xl bg-cream px-3 py-2 text-xs text-ink/70">Sin cargo · {STORE.pickupAddress} · {STORE.pickupHours}</p>
      )}
      {err && <p className="text-xs text-terra">{err}</p>}
      {delivery.mode === 'envio' && totals.quote?.ok && (
        <p className="text-xs text-ink/70">Envío a {totals.quote.zone} · {totals.quote.days} · <b>{totals.shipping === 0 ? 'Gratis' : money(totals.quote.cost)}</b></p>
      )}
    </div>
  )
}

export function CouponBox() {
  const { coupon, setCoupon, totals } = useCart()
  const [code, setCode] = useState('')
  const [err, setErr] = useState('')
  const apply = e => {
    e.preventDefault()
    const r = applyCoupon(code, totals.subtotal)
    if (!r.ok) return setErr(r.error || 'Cupón inválido')
    setErr(''); setCoupon(r.code); setCode('')
  }
  if (coupon) return (
    <div className="flex items-center justify-between rounded-2xl border border-dashed border-yerba/50 bg-yerba/[.06] px-3 py-2 text-sm">
      <span className="flex items-center gap-2"><TagIcon /> <b>{coupon}</b> {totals.coupon.ok ? <span className="text-ink/60">· {totals.coupon.label}</span> : <span className="text-terra">· {totals.coupon.error}</span>}</span>
      <button onClick={() => setCoupon('')} className="text-xs font-semibold text-terra hover:underline">Quitar</button>
    </div>
  )
  return (
    <form onSubmit={apply}>
      <div className="flex gap-2">
        <input className="input py-2.5 uppercase" value={code} onChange={e => setCode(e.target.value)} placeholder="Cupón de descuento" aria-label="Cupón" />
        <button className="btn-ghost shrink-0 px-4 py-2.5 text-sm">Aplicar</button>
      </div>
      {err && <p className="mt-1 text-xs text-terra">{err}</p>}
    </form>
  )
}

export function TotalsTable({ compact }) {
  const { totals, delivery } = useCart()
  const row = 'flex justify-between'
  return (
    <div className={`space-y-1.5 ${compact ? 'text-sm' : ''}`}>
      <div className={row}><span className="text-ink/60">Subtotal</span><span>{money(totals.subtotal)}</span></div>
      {totals.discount > 0 && <div className={`${row} text-yerba`}><span>Descuento ({totals.coupon.code})</span><span>−{money(totals.discount)}</span></div>}
      <div className={row}><span className="text-ink/60">Envío</span>
        <span>{delivery.mode === 'retiro' ? 'Retiro gratis' : totals.quote?.ok ? (totals.shipping ? money(totals.shipping) : 'Gratis') : <span className="text-ink/45">Ingresá tu CP</span>}</span>
      </div>
      <div className={`${row} border-t border-ink/10 pt-2 text-lg font-bold`}><span>Total</span><span>{money(totals.total)}</span></div>
    </div>
  )
}
