import ProductArt from './ProductArt.jsx'
import { money } from '../lib/format.js'

export default function ProductCard({ product, index = 0 }) {
  const stock = product.variants.reduce((s, v) => s + v.stock, 0)
  const minPrice = product.price + Math.min(...product.variants.map(v => v.priceDelta))
  const several = new Set(product.variants.map(v => v.priceDelta)).size > 1
  return (
    <a href={`#/producto/${product.id}`} className="group block animate-fadein" style={{ animationDelay: `${index * 40}ms` }}>
      <div className="relative overflow-hidden rounded-3xl border border-ink/10">
        <ProductArt product={product} className={`aspect-square w-full transition duration-500 group-hover:scale-105 ${stock === 0 ? 'grayscale opacity-60' : ''}`} />
        {product.badge && stock > 0 && <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-yerba">{product.badge}</span>}
        {stock === 0 && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-cream">Sin stock</span>}
        {stock > 0 && stock <= 5 && <span className="absolute bottom-3 left-3 rounded-full bg-terra px-3 py-1 text-[11px] font-bold text-cream">¡Últimas {stock}!</span>}
      </div>
      <div className="mt-3 px-1">
        <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-ink/45">{product.category}</p>
        <h3 className="font-display text-lg leading-snug group-hover:text-terra sm:text-xl">{product.name}</h3>
        <p className="mt-1 font-semibold">{several && <span className="text-sm font-normal text-ink/55">desde </span>}{money(minPrice)}</p>
        <p className="text-xs text-ink/50">3 cuotas de {money(Math.round(minPrice / 3))}</p>
      </div>
    </a>
  )
}
