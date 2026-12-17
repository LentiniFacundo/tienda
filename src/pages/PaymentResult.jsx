import { useEffect, useState } from 'react'
import { getOrder, DEMO } from '../lib/api.js'
import { useCart } from '../lib/cart.jsx'
import { money, STATUS } from '../lib/format.js'
import { STORE } from '../../shared/pricing.js'

const VIEWS = {
  exito: { icon: '✓', ring: 'bg-yerba', title: '¡Gracias por tu compra!', text: 'Tu pago fue aprobado. Te mandamos el detalle por email y te avisamos cuando despachemos.' },
  pendiente: { icon: '⏳', ring: 'bg-amber-500', title: 'Tu pago está pendiente', text: 'Apenas Mercado Pago lo acredite te confirmamos el pedido. Si pagaste en efectivo puede demorar hasta 2 días hábiles.' },
  error: { icon: '!', ring: 'bg-terra', title: 'El pago no se pudo completar', text: 'No se realizó ningún cobro. Tu carrito sigue guardado: podés intentar con otro medio de pago.' }
}

export default function PaymentResult({ kind, query }) {
  const view = VIEWS[kind] || VIEWS.error
  const id = query.external_reference
  const [order, setOrder] = useState(null)
  const { clear } = useCart()

  useEffect(() => {
    if (kind === 'exito' || kind === 'pendiente') clear()
    let tries = 0, t
    const load = () => getOrder(id, query.payment_id || query.collection_id).then(o => {
      setOrder(o)
      // con servidor real el webhook puede tardar unos segundos: reintentamos
      if (!DEMO && kind === 'exito' && o?.status === 'pending' && tries++ < 6) t = setTimeout(load, 2500)
    })
    if (id) load()
    return () => clearTimeout(t)
  }, [kind, id])

  return (
    <main className="mx-auto max-w-xl px-5 py-14 text-center">
      <div className={`mx-auto grid h-20 w-20 place-items-center rounded-full text-4xl font-bold text-cream ${view.ring}`}>{view.icon}</div>
      <h1 className="mt-6 font-display text-4xl font-semibold">{view.title}</h1>
      <p className="mt-3 text-ink/70">{view.text}</p>
      {order && (
        <div className="card mt-8 p-5 text-left text-sm">
          <div className="flex items-center justify-between">
            <p className="font-display text-xl">Orden {order.id}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS[order.status]?.cls}`}>{STATUS[order.status]?.label}</span>
          </div>
          <ul className="mt-3 space-y-1">
            {order.items.map((i, k) => <li key={k} className="flex justify-between gap-3"><span>{i.qty}× {i.name}{i.variant ? ` · ${i.variant}` : ''}</span><span>{money(i.price * i.qty)}</span></li>)}
          </ul>
          <div className="mt-3 space-y-1 border-t border-ink/10 pt-3">
            {order.discount > 0 && <p className="flex justify-between text-yerba"><span>Descuento {order.coupon}</span><span>−{money(order.discount)}</span></p>}
            <p className="flex justify-between"><span>Envío</span><span>{order.delivery?.mode === 'retiro' ? 'Retiro en local' : order.shipping ? money(order.shipping) : 'Gratis'}</span></p>
            <p className="flex justify-between text-base font-bold"><span>Total</span><span>{money(order.total)}</span></p>
          </div>
          <p className="mt-3 text-ink/60">{order.delivery?.mode === 'retiro' ? `Retiro en ${STORE.pickupAddress}` : `Envío a ${order.delivery?.address || ''}, ${order.delivery?.city || ''} (CP ${order.delivery?.cp})`}</p>
          {query.payment_id && <p className="mt-1 text-xs text-ink/45">ID de pago: {query.payment_id}</p>}
        </div>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {kind === 'error' && <a href="#/checkout" className="btn-terra">Reintentar el pago</a>}
        <a href="#/" className={kind === 'error' ? 'btn-ghost' : 'btn-primary'}>Volver a la tienda</a>
      </div>
    </main>
  )
}
