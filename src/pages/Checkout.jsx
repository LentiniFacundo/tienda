import { useState } from 'react'
import { useCart } from '../lib/cart.jsx'
import { createCheckout, DEMO } from '../lib/api.js'
import { money } from '../lib/format.js'
import { findVariant, shippingQuote, STORE } from '../../shared/pricing.js'
import { go } from '../lib/router.js'
import ProductArt from '../components/ProductArt.jsx'
import { CouponBox, TotalsTable } from '../components/CartParts.jsx'
import { ArrowLeft, TruckIcon, StoreIcon } from '../components/Icons.jsx'

const PROVINCIAS = ['CABA', 'Buenos Aires', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja', 'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán']

export default function Checkout() {
  const { lines, totals, delivery, setDelivery, coupon } = useCart()
  const [f, setF] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ronda.customer.v1')) || {} } catch { return {} }
  })
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const set = k => e => setF(s => ({ ...s, [k]: e.target.value }))

  if (lines.length === 0) return (
    <main className="mx-auto max-w-xl px-5 py-20 text-center">
      <p className="font-display text-3xl">Tu carrito está vacío</p>
      <a href="#/" className="btn-primary mt-6">Ir a la tienda</a>
    </main>
  )

  const submit = async e => {
    e.preventDefault()
    setErr('')
    if (delivery.mode === 'envio') {
      const q = shippingQuote(delivery.cp)
      if (!q.ok) return setErr('Revisá el código postal: ' + q.error)
    }
    setLoading(true)
    try {
      const customer = { name: f.name, email: f.email, phone: f.phone, dni: f.dni || '' }
      localStorage.setItem('ronda.customer.v1', JSON.stringify(f))
      const payload = {
        items: lines.map(l => ({ productId: l.productId, variantId: l.variantId, qty: l.qty })),
        customer,
        delivery: delivery.mode === 'envio'
          ? { mode: 'envio', cp: delivery.cp, address: f.address, city: f.city, province: f.province || 'CABA', notes: f.notes || '' }
          : { mode: 'retiro' },
        coupon: totals.coupon.ok ? coupon : ''
      }
      const { redirectUrl } = await createCheckout(payload)
      if (redirectUrl.startsWith('#')) go(redirectUrl.slice(1))
      else window.location.href = redirectUrl
    } catch (ex) {
      setErr(ex.message)
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-6">
      <a href="#/" className="inline-flex items-center gap-1 text-sm text-ink/60 hover:text-ink"><ArrowLeft /> Seguir comprando</a>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Finalizar compra</h1>
      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <fieldset className="card space-y-4 p-5 sm:p-6">
            <legend className="sr-only">Tus datos</legend>
            <h2 className="font-display text-2xl"><span className="text-terra">1.</span> Tus datos</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label" htmlFor="name">Nombre y apellido</label><input id="name" required className="input" value={f.name || ''} onChange={set('name')} autoComplete="name" /></div>
              <div><label className="label" htmlFor="email">Email</label><input id="email" required type="email" className="input" value={f.email || ''} onChange={set('email')} autoComplete="email" placeholder="vos@mail.com" /></div>
              <div><label className="label" htmlFor="phone">Celular</label><input id="phone" required inputMode="tel" className="input" value={f.phone || ''} onChange={set('phone')} autoComplete="tel" placeholder="11 5555 5555" /></div>
              <div><label className="label" htmlFor="dni">DNI (opcional)</label><input id="dni" inputMode="numeric" className="input" value={f.dni || ''} onChange={set('dni')} /></div>
            </div>
          </fieldset>

          <fieldset className="card space-y-4 p-5 sm:p-6">
            <legend className="sr-only">Entrega</legend>
            <h2 className="font-display text-2xl"><span className="text-terra">2.</span> Entrega</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {[['envio', 'Envío a domicilio', 'Correo / moto en CABA', TruckIcon], ['retiro', 'Retiro en el local', 'Sin cargo · San Telmo', StoreIcon]].map(([m, t, d, I]) => (
                <label key={m} className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${delivery.mode === m ? 'border-yerba bg-yerba/[.06] ring-2 ring-yerba/20' : 'border-ink/15'}`}>
                  <input type="radio" name="mode" className="mt-1 accent-yerba" checked={delivery.mode === m} onChange={() => setDelivery({ mode: m })} />
                  <span><span className="flex items-center gap-2 font-semibold"><I />{t}</span><span className="text-sm text-ink/60">{d}</span></span>
                </label>
              ))}
            </div>
            {delivery.mode === 'envio' ? (
              <div className="grid gap-4 sm:grid-cols-6">
                <div className="sm:col-span-4"><label className="label" htmlFor="address">Calle, número, piso/depto</label><input id="address" required className="input" value={f.address || ''} onChange={set('address')} autoComplete="street-address" placeholder="Av. Corrientes 1234, 5° B" /></div>
                <div className="sm:col-span-2"><label className="label" htmlFor="cp">Código postal</label><input id="cp" required className="input" value={delivery.cp} onChange={e => setDelivery({ cp: e.target.value })} maxLength={8} placeholder="1425" /></div>
                <div className="sm:col-span-3"><label className="label" htmlFor="city">Localidad</label><input id="city" required className="input" value={f.city || ''} onChange={set('city')} /></div>
                <div className="sm:col-span-3"><label className="label" htmlFor="province">Provincia</label>
                  <select id="province" className="input" value={f.province || 'CABA'} onChange={set('province')}>{PROVINCIAS.map(p => <option key={p}>{p}</option>)}</select>
                </div>
                <div className="sm:col-span-6"><label className="label" htmlFor="notes">Indicaciones (opcional)</label><input id="notes" className="input" value={f.notes || ''} onChange={set('notes')} placeholder="Timbre que no anda, dejar en portería…" /></div>
                {totals.quote && <p className={`sm:col-span-6 text-sm ${totals.quote.ok ? 'text-ink/70' : 'text-terra'}`}>{totals.quote.ok ? `Envío a ${totals.quote.zone}: ${totals.shipping ? money(totals.shipping) : 'gratis'} · llega en ${totals.quote.days}` : totals.quote.error}</p>}
              </div>
            ) : (
              <p className="rounded-2xl bg-paper p-4 text-sm">Retirás en <b>{STORE.pickupAddress}</b> · {STORE.pickupHours}. Te avisamos por WhatsApp cuando esté listo (normalmente en 24 h).</p>
            )}
          </fieldset>

          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl"><span className="text-terra">3.</span> Pago</h2>
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#009ee3]/30 bg-[#009ee3]/[.06] p-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#009ee3] text-lg font-black text-white">MP</span>
              <p className="text-sm"><b>Mercado Pago</b> — tarjetas, débito, dinero en cuenta o efectivo. Te llevamos a pagar de forma segura.
                {DEMO && <span className="mt-1 block font-semibold text-terra">Modo prueba: el pago es simulado, no se cobra nada.</span>}</p>
            </div>
          </div>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="card space-y-4 p-5">
            <h2 className="font-display text-2xl">Tu pedido</h2>
            <ul className="space-y-3">
              {totals.lines.map(l => {
                const v = findVariant(l.product, l.variantId)
                return (
                  <li key={l.key} className="flex items-center gap-3 text-sm">
                    <div className="relative"><ProductArt product={l.product} color={v?.color} className="h-14 w-14 rounded-xl" /><span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-cream">{l.qty}</span></div>
                    <span className="flex-1 leading-tight">{l.product.name}{l.product.optionName && <span className="block text-xs text-ink/55">{v?.label}</span>}</span>
                    <span className="font-medium">{money(l.total)}</span>
                  </li>
                )
              })}
            </ul>
            <CouponBox />
            <TotalsTable />
            {err && <p className="rounded-xl bg-terra/10 p-3 text-sm text-terra">{err}</p>}
            <button className="btn-primary w-full bg-[#009ee3] hover:bg-[#0088c4]" disabled={loading}>{loading ? 'Creando tu orden…' : `Pagar ${money(totals.total)} con Mercado Pago`}</button>
            <p className="text-center text-xs text-ink/50">Al confirmar aceptás los términos de la tienda.</p>
          </div>
        </aside>
      </form>
    </main>
  )
}
