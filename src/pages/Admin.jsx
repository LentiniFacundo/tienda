import { useEffect, useState } from 'react'
import { listOrders, updateOrderStatus, updateStock, resetDemo, DEMO } from '../lib/api.js'
import { money, dateTime, STATUS } from '../lib/format.js'
import ProductArt from '../components/ProductArt.jsx'

const PIN_KEY = 'ronda.admin.pin'

export default function Admin({ products, onProducts }) {
  const [pin, setPin] = useState(() => sessionStorage.getItem(PIN_KEY) || '')
  const [ok, setOk] = useState(() => !!sessionStorage.getItem(PIN_KEY))
  const [tab, setTab] = useState('ordenes')
  const [orders, setOrders] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => { if (ok) listOrders(pin).then(setOrders).catch(e => { setErr(e.message); setOk(false); sessionStorage.removeItem(PIN_KEY) }) }, [ok])

  const login = e => {
    e.preventDefault()
    if (DEMO && pin !== '1234') return setErr('PIN incorrecto')
    sessionStorage.setItem(PIN_KEY, pin); setErr(''); setOk(true)
  }

  if (!ok) return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <form onSubmit={login} className="card space-y-4 p-6 text-center">
        <h1 className="font-display text-3xl">Panel de la tienda</h1>
        <p className="text-sm text-ink/60">Ingresá el PIN de administración{DEMO && <> (demo: <b>1234</b>)</>}.</p>
        <input className="input text-center text-2xl tracking-[.5em]" type="password" inputMode="numeric" maxLength={8} value={pin} onChange={e => setPin(e.target.value)} autoFocus aria-label="PIN" />
        {err && <p className="text-sm text-terra">{err}</p>}
        <button className="btn-primary w-full">Entrar</button>
      </form>
    </main>
  )

  const paid = orders.filter(o => ['paid', 'shipped', 'delivered'].includes(o.status))
  const revenue = paid.reduce((s, o) => s + o.total, 0)
  const lowStock = products.flatMap(p => p.variants.filter(v => v.stock <= 3)).length

  const setStatus = async (id, status) => setOrders(await updateOrderStatus(id, status, pin))
  const saveStock = async (pid, vid, val) => { try { onProducts(await updateStock(pid, vid, val, pin)) } catch (e) { alert(e.message) } }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-terra">Admin {DEMO && '· modo demo (datos en este navegador)'}</p>
          <h1 className="font-display text-4xl font-semibold">Panel de Ronda</h1>
        </div>
        <div className="flex gap-2">
          {DEMO && <button className="btn-ghost px-4 py-2 text-sm" onClick={() => { if (confirm('¿Borrar órdenes, stock y carrito de la demo?')) { resetDemo(); location.reload() } }}>Reiniciar demo</button>}
          <button className="btn-ghost px-4 py-2 text-sm" onClick={() => { sessionStorage.removeItem(PIN_KEY); setOk(false); setPin('') }}>Salir</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {[['Órdenes', orders.length], ['Facturado', money(revenue)], ['Variantes con stock bajo', lowStock]].map(([l, v]) => (
          <div key={l} className="card p-4"><p className="text-xs text-ink/55">{l}</p><p className="mt-1 font-display text-2xl sm:text-3xl">{v}</p></div>
        ))}
      </div>

      <div className="mt-6 flex gap-2">
        {[['ordenes', 'Órdenes'], ['stock', 'Stock']].map(([id, l]) => (
          <button key={id} onClick={() => setTab(id)} className={`pill ${tab === id ? 'border-ink bg-ink text-cream' : 'border-ink/15'}`}>{l}</button>
        ))}
      </div>

      {tab === 'ordenes' ? (
        orders.length === 0 ? <p className="card mt-4 p-8 text-center text-ink/60">Todavía no hay órdenes. Hacé una compra de prueba en la tienda.</p> : (
          <div className="mt-4 space-y-3">
            {orders.map(o => (
              <div key={o.id} className="card p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{o.id} <span className="font-normal text-ink/50">· {dateTime(o.createdAt)}</span></p>
                    <p className="text-sm text-ink/65">{o.customer?.name} · {o.customer?.email} · {o.customer?.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xl">{money(o.total)}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS[o.status]?.cls}`}>{STATUS[o.status]?.label}</span>
                    <select className="input w-auto py-1.5 text-sm" value={o.status} onChange={e => setStatus(o.id, e.target.value)} aria-label={`Estado de ${o.id}`}>
                      {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                    </select>
                  </div>
                </div>
                <p className="mt-2 text-sm">{o.items.map(i => `${i.qty}× ${i.name}${i.variant ? ` (${i.variant})` : ''}`).join(' · ')}</p>
                <p className="mt-1 text-xs text-ink/50">
                  {o.delivery?.mode === 'retiro' ? 'Retiro en local' : `Envío · ${o.delivery?.address}, ${o.delivery?.city}, ${o.delivery?.province} (CP ${o.delivery?.cp})`}
                  {o.coupon && ` · Cupón ${o.coupon}`}{o.payment?.id && ` · Pago ${o.payment.id}`}
                </p>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="card mt-4 divide-y divide-ink/10">
          {products.map(p => (
            <div key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3">
                <ProductArt product={p} className="h-12 w-12 rounded-xl" />
                <div><p className="font-medium">{p.name}</p><p className="text-xs text-ink/50">{money(p.price)}</p></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.variants.map(v => (
                  <label key={v.id} className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm ${v.stock === 0 ? 'border-terra/50 bg-terra/5' : v.stock <= 3 ? 'border-amber-400/60' : 'border-ink/15'}`}>
                    <span className="text-ink/70">{v.label}</span>
                    <input type="number" min="0" defaultValue={v.stock} key={v.stock} className="w-16 rounded-lg border border-ink/15 bg-white px-2 py-1 text-right"
                      onBlur={e => Number(e.target.value) !== v.stock && saveStock(p.id, v.id, e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} aria-label={`Stock ${p.name} ${v.label}`} />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
