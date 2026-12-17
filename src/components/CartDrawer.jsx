import { useEffect } from 'react'
import { useCart } from '../lib/cart.jsx'
import { money } from '../lib/format.js'
import { findVariant } from '../../shared/pricing.js'
import ProductArt from './ProductArt.jsx'
import { XIcon } from './Icons.jsx'
import { QtyStepper, FreeShippingBar, DeliveryPicker, CouponBox, TotalsTable } from './CartParts.jsx'
import { go } from '../lib/router.js'

export default function CartDrawer() {
  const { open, setOpen, lines, totals, setQty, remove, stockOf, count } = useCart()
  useEffect(() => {
    const k = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => window.removeEventListener('keydown', k)
  }, [open])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Carrito">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <aside data-testid="cart-drawer" className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slidein flex-col bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-2xl">Tu carrito <span className="text-base text-ink/50">({count})</span></h2>
          <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-ink/5" aria-label="Cerrar"><XIcon /></button>
        </div>
        {lines.length === 0 ? (
          <div className="grid flex-1 place-items-center p-8 text-center">
            <div>
              <p className="font-display text-3xl italic">El mate está vacío</p>
              <p className="mt-2 text-ink/60">Sumá algo rico para la ronda.</p>
              <button className="btn-primary mt-6" onClick={() => { setOpen(false); go('/') }}>Ver productos</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              <FreeShippingBar />
              <ul className="divide-y divide-ink/10">
                {lines.map(l => {
                  const v = findVariant(l.product, l.variantId)
                  return (
                    <li key={l.key} className="flex gap-3 py-3">
                      <ProductArt product={l.product} color={v?.color} className="h-20 w-20 shrink-0 rounded-2xl" />
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-2">
                          <p className="font-medium leading-snug">{l.product.name}</p>
                          <button onClick={() => remove(l.key)} className="h-fit text-xs text-ink/45 hover:text-terra">Quitar</button>
                        </div>
                        {l.product.optionName && <p className="text-xs text-ink/55">{l.product.optionName}: {v?.label}</p>}
                        <div className="mt-2 flex items-center justify-between">
                          <QtyStepper small value={l.qty} max={stockOf(l.productId, l.variantId)} onChange={q => setQty(l.key, q)} />
                          <span className="font-semibold">{money(totals.lines.find(t => t.key === l.key)?.total)}</span>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <div className="space-y-3 border-t border-ink/10 pt-4">
                <DeliveryPicker />
                <CouponBox />
              </div>
            </div>
            <div className="space-y-3 border-t border-ink/10 bg-cream px-5 py-4">
              <TotalsTable compact />
              <button className="btn-primary w-full" onClick={() => { setOpen(false); go('/checkout') }}>Iniciar compra</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
