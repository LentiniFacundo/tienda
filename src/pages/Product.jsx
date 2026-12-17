import { useEffect, useState } from 'react'
import ProductArt from '../components/ProductArt.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { QtyStepper } from '../components/CartParts.jsx'
import { ArrowLeft } from '../components/Icons.jsx'
import { useCart } from '../lib/cart.jsx'
import { money } from '../lib/format.js'
import { unitPrice, FREE_SHIPPING_FROM } from '../../shared/pricing.js'

export default function Product({ product, products }) {
  const { add, lines } = useCart()
  const firstAvailable = product?.variants.find(v => v.stock > 0) || product?.variants[0]
  const [vid, setVid] = useState(firstAvailable?.id)
  const [qty, setQty] = useState(1)
  useEffect(() => { setVid(firstAvailable?.id); setQty(1); window.scrollTo(0, 0) }, [product?.id])

  if (!product) return (
    <main className="mx-auto max-w-6xl px-5 py-20 text-center">
      <p className="font-display text-3xl">Producto no encontrado</p>
      <a href="#/" className="btn-primary mt-6">Volver a la tienda</a>
    </main>
  )
  const v = product.variants.find(x => x.id === vid) || product.variants[0]
  const inCart = lines.find(l => l.key === `${product.id}:${v.id}`)?.qty || 0
  const available = Math.max(0, v.stock - inCart)
  const price = unitPrice(product, v.id)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).concat(products.filter(p => p.category !== product.category)).slice(0, 4)

  return (
    <main className="mx-auto max-w-6xl px-5 pt-6">
      <a href="#/" className="inline-flex items-center gap-1 text-sm text-ink/60 hover:text-ink"><ArrowLeft /> Volver a la tienda</a>
      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="self-start overflow-hidden rounded-[40px] border border-ink/10 md:sticky md:top-24">
          <ProductArt product={product} color={v.color} className="aspect-square w-full" />
        </div>
        <div className="md:pt-4">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-terra">{product.category}{product.badge ? ` · ${product.badge}` : ''}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-semibold">{money(price)}</p>
          <p className="text-sm text-ink/60">3 cuotas sin interés de {money(Math.round(price / 3))} con Mercado Pago</p>
          <p className="mt-5 text-ink/75">{product.description}</p>

          {product.optionName && (
            <div className="mt-6">
              <p className="label">{product.optionName}: <span className="normal-case tracking-normal text-ink">{v.label}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map(x => (
                  <button key={x.id} onClick={() => { setVid(x.id); setQty(1) }}
                    className={`pill flex items-center gap-2 ${x.id === v.id ? 'border-ink bg-ink text-cream' : 'border-ink/20 hover:border-ink'} ${x.stock === 0 ? 'line-through opacity-50' : ''}`}>
                    {x.color && <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ background: x.color }} />}
                    {x.label}{x.priceDelta > 0 && <span className="opacity-60">+{money(x.priceDelta)}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className={`mt-5 text-sm font-medium ${v.stock === 0 ? 'text-terra' : v.stock <= 5 ? 'text-terra' : 'text-yerba'}`}>
            {v.stock === 0 ? 'Sin stock en esta variante' : v.stock <= 5 ? `¡Quedan solo ${v.stock}!` : `En stock (${v.stock} disponibles)`}
          </p>

          <div className="mt-4 flex gap-3">
            <QtyStepper value={Math.min(qty, Math.max(1, available))} max={available} onChange={n => setQty(Math.max(1, n))} />
            <button className="btn-primary flex-1" disabled={available === 0} onClick={() => add(product.id, v.id, Math.min(qty, available))}>
              {v.stock === 0 ? 'Sin stock' : available === 0 ? 'Ya tenés todo el stock' : 'Agregar al carrito'}
            </button>
          </div>
          {inCart > 0 && <p className="mt-2 text-xs text-ink/55">Ya tenés {inCart} en el carrito.</p>}

          <ul className="mt-8 space-y-2 border-t border-ink/10 pt-6 text-sm">
            {product.details.map(d => <li key={d} className="flex gap-2"><span className="text-terra">✦</span>{d}</li>)}
          </ul>
          <div className="mt-6 rounded-2xl bg-yerba/[.07] p-4 text-sm text-ink/75">
            Envío gratis desde {money(FREE_SHIPPING_FROM)} · Retiro sin cargo en San Telmo · Cambios dentro de los 30 días
          </div>
        </div>
      </div>
      <section className="mt-20">
        <h2 className="font-display text-3xl">También te puede gustar</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{related.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </main>
  )
}
