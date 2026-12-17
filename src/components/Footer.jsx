import { STORE } from '../../shared/pricing.js'
import { DEMO } from '../lib/api.js'
export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-cream/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-3xl italic text-cream">ronda</p>
          <p className="mt-2 text-sm">Matería de barrio desde 2019. El mate se comparte.</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-cream">Local</p>
          <p>{STORE.pickupAddress}</p><p>{STORE.pickupHours}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-cream">Pagos y envíos</p>
          <p>Mercado Pago · Envíos a todo el país</p>
          <p>Envío gratis desde $60.000</p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs text-cream/50">
          <span>Ronda es una marca ficticia. {DEMO ? 'Modo demo: los pagos son simulados.' : 'Mercado Pago en modo prueba.'}</span>
          <span>Demo desarrollada por Facundo Lentini · React + Tailwind + Node + MongoDB + Mercado Pago</span>
        </div>
      </div>
    </footer>
  )
}
