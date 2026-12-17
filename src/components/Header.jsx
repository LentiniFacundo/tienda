import { useCart } from '../lib/cart.jsx'
import { BagIcon, MateLogo } from './Icons.jsx'
import { DEMO } from '../lib/api.js'

export default function Header() {
  const { count, setOpen } = useCart()
  return (
    <>
      <div className="overflow-hidden bg-yerba text-cream text-[13px]">
        <div className="flex w-max animate-marquee gap-10 py-2 pr-10">
          {[0, 1].map(k => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1}>
              <span>✦ Envío gratis desde $60.000</span><span>Cupón <b>BIENVENIDA10</b>: 10% off en tu primera compra</span>
              <span>Retiro sin cargo en San Telmo</span><span>Pagá con Mercado Pago · hasta 3 cuotas</span>
              <span>Envíos a todo el país ✦</span>
            </div>
          ))}
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#/" className="flex items-center gap-2 text-yerba">
            <MateLogo />
            <span className="font-display text-3xl font-semibold italic leading-none tracking-tight">ronda</span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[.2em] text-ink/50 sm:inline">matería · San Telmo</span>
          </a>
          <nav className="flex items-center gap-1 sm:gap-3">
            {DEMO && <span className="hidden rounded-full bg-terra/10 px-3 py-1 text-xs font-semibold text-terra sm:inline">Modo demo</span>}
            <a href="#/" className="hidden px-3 py-2 text-sm font-medium hover:text-terra sm:inline">Tienda</a>
            <a href="#/admin" className="px-3 py-2 text-sm font-medium hover:text-terra">Admin</a>
            <button onClick={() => setOpen(true)} className="relative rounded-full bg-ink p-3 text-cream transition hover:bg-yerba" aria-label="Abrir carrito">
              <BagIcon />
              {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-[11px] font-bold">{count}</span>}
            </button>
          </nav>
        </div>
      </header>
    </>
  )
}
