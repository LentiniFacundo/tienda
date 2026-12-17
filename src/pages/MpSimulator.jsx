// Simulación de Mercado Pago Checkout Pro para el MODO DEMO (sin servidor).
// En producción esta pantalla no existe: el usuario va al init_point real de Mercado Pago.
import { useEffect, useState } from 'react'
import { getOrder, demoResolvePayment } from '../lib/api.js'
import { money } from '../lib/format.js'
import { go } from '../lib/router.js'

const OPTIONS = [
  { id: 'approved', title: 'Pagar con tarjeta de prueba', desc: 'Visa •••• 4509 · titular APRO', route: 'exito' },
  { id: 'pending', title: 'Simular pago pendiente', desc: 'Efectivo en Pago Fácil / Rapipago · titular CONT', route: 'pendiente' },
  { id: 'rejected', title: 'Simular pago rechazado', desc: 'Mastercard •••• 5031 · titular OTHE', route: 'error' }
]

export default function MpSimulator({ orderId }) {
  const [order, setOrder] = useState(undefined)
  const [choice, setChoice] = useState('approved')
  const [busy, setBusy] = useState(false)
  useEffect(() => { getOrder(orderId).then(setOrder) }, [orderId])

  if (order === undefined) return <div className="min-h-screen bg-[#ededed]" />
  if (!order) return <main className="p-10 text-center">Orden no encontrada. <a className="underline" href="#/">Volver</a></main>

  const pay = async () => {
    setBusy(true)
    const o = await demoResolvePayment(order.id, choice)
    const opt = OPTIONS.find(x => x.id === choice)
    // Igual que Mercado Pago: vuelve a la back_url con los parámetros del pago
    go(`/pago/${opt.route}`, { external_reference: o.id, collection_status: choice, payment_id: o.payment.id })
  }

  return (
    <div className="min-h-screen bg-[#ededed] font-body text-[#333]">
      <div className="bg-[#fff159] shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <span className="flex items-center gap-2 font-bold text-[#2d3277]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#2d3277] text-xs text-white">MP</span>Checkout Pro</span>
          <span className="rounded-full bg-terra px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Modo prueba</span>
        </div>
      </div>
      <div className="bg-terra px-5 py-2 text-center text-xs font-semibold text-white">
        Simulación de demo · No es Mercado Pago real y no se procesa ningún pago
      </div>
      <main className="mx-auto grid max-w-3xl gap-5 px-5 py-8 md:grid-cols-[1fr_260px]">
        <section>
          <h1 className="text-xl font-semibold">¿Cómo querés pagar?</h1>
          <div className="mt-4 space-y-3">
            {OPTIONS.map(o => (
              <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-lg bg-white p-4 shadow-sm ring-2 transition ${choice === o.id ? 'ring-[#009ee3]' : 'ring-transparent'}`}>
                <input type="radio" name="mp" className="accent-[#009ee3]" checked={choice === o.id} onChange={() => setChoice(o.id)} />
                <span><span className="block font-medium">{o.title}</span><span className="text-sm text-[#999]">{o.desc}</span></span>
              </label>
            ))}
          </div>
          <button onClick={pay} disabled={busy} className="mt-6 w-full rounded-md bg-[#009ee3] py-3.5 font-semibold text-white hover:bg-[#0088c4] disabled:opacity-60">
            {busy ? 'Procesando pago…' : choice === 'approved' ? `Pagar ${money(order.total)}` : 'Continuar'}
          </button>
          <button onClick={() => go('/checkout')} className="mt-3 w-full text-sm text-[#009ee3] hover:underline">Volver a la tienda</button>
        </section>
        <aside className="h-fit rounded-lg bg-white p-4 text-sm shadow-sm">
          <p className="font-semibold">Resumen de compra</p>
          <p className="mt-1 text-[#999]">Ronda · Orden {order.id}</p>
          <ul className="mt-3 space-y-1">
            {order.items.map((i, k) => <li key={k} className="flex justify-between gap-2"><span>{i.qty}× {i.name}</span><span>{money(i.price * i.qty)}</span></li>)}
            {order.discount > 0 && <li className="flex justify-between text-[#00a650]"><span>Descuento</span><span>−{money(order.discount)}</span></li>}
            <li className="flex justify-between"><span>Envío</span><span>{order.shipping ? money(order.shipping) : 'Gratis'}</span></li>
          </ul>
          <p className="mt-3 flex justify-between border-t pt-3 text-base font-semibold"><span>Pagás</span><span>{money(order.total)}</span></p>
        </aside>
      </main>
    </div>
  )
}
