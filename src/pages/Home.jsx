import { useMemo } from 'react'
import { CATEGORIES } from '../../shared/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductArt from '../components/ProductArt.jsx'
import { SearchIcon, TruckIcon, CardIcon, MateLogo } from '../components/Icons.jsx'
import { go } from '../lib/router.js'

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Home({ products, query }) {
  const cat = query.cat || ''
  const q = query.q || ''
  const sort = query.orden || ''
  const setQ = (patch, opts) => go('/', { cat, q, orden: sort, ...patch }, opts)

  const list = useMemo(() => {
    let l = products.filter(p => (!cat || p.category === cat) && (!q || norm(p.name + ' ' + p.short + ' ' + p.category).includes(norm(q))))
    if (sort === 'menor') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'mayor') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [products, cat, q, sort])

  const hero = products.find(p => p.id === 'mate-imperial')
  const heroYerba = products.find(p => p.id === 'yerba-ronda-blend')

  return (
    <main>
      {!q && !cat && (
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-6 pt-8 md:grid-cols-2 md:pt-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-terra">Matería de barrio · San Telmo</p>
            <h1 className="mt-3 font-display text-[44px] font-semibold leading-[.95] tracking-tight sm:text-6xl lg:text-7xl">
              Mate para <em className="font-medium text-yerba">compartir</em>,<br />no para coleccionar.
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink/70">Mates curados a mano, yerba propia estacionada 24 meses y todo lo que necesitás para tu ronda. Envíos a todo el país.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#catalogo" className="btn-primary">Ver la tienda</a>
              <button onClick={() => setQ({ cat: 'kits' })} className="btn-ghost">Kits para regalar</button>
            </div>
            <div className="mt-8 flex gap-6 text-sm text-ink/60">
              <span><b className="block font-display text-2xl text-ink">4,9★</b>+2.300 reseñas</span>
              <span><b className="block font-display text-2xl text-ink">24 m</b>de estacionamiento</span>
              <span><b className="block font-display text-2xl text-ink">48 h</b>envíos en CABA</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            {hero && <div className="overflow-hidden rounded-[48px] rounded-tr-[140px] border border-ink/10 shadow-xl shadow-yerba/10"><ProductArt product={hero} className="aspect-square w-full" /></div>}
            {heroYerba && (
              <a href={`#/producto/${heroYerba.id}`} className="absolute -bottom-5 -left-3 flex w-56 items-center gap-3 rounded-2xl border border-ink/10 bg-cream p-2 pr-4 shadow-lg sm:-left-8">
                <ProductArt product={heroYerba} className="h-14 w-14 rounded-xl" />
                <span className="text-sm leading-tight"><b className="block">Yerba Ronda Blend</b><span className="text-ink/60">la que cebamos en el local</span></span>
              </a>
            )}
            <span className="absolute -right-2 top-6 rotate-12 rounded-full bg-terra px-4 py-2 font-display text-sm italic text-cream shadow">curado a mano</span>
          </div>
        </section>
      )}

      <section id="catalogo" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl">{cat ? CATEGORIES.find(c => c.id === cat)?.label : q ? `Resultados para “${q}”` : 'La tienda'}</h2>
          <div className="flex gap-2">
            <label className="relative min-w-0 flex-1 md:w-72 md:flex-none">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"><SearchIcon /></span>
              <input className="input pl-11" type="search" placeholder="Buscar mate, yerba, termo…" value={q} onChange={e => setQ({ q: e.target.value }, { replace: true })} aria-label="Buscar productos" />
            </label>
            <select className="input !w-auto shrink-0 pr-8" value={sort} onChange={e => setQ({ orden: e.target.value })} aria-label="Ordenar">
              <option value="">Destacados</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option>
            </select>
          </div>
        </div>
        <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5">
          <button onClick={() => setQ({ cat: '' })} className={`pill ${!cat ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink/50'}`}>Todo</button>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setQ({ cat: c.id })} className={`pill ${cat === c.id ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink/50'}`}>{c.label}</button>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="card mt-8 p-10 text-center">
            <p className="font-display text-2xl">No encontramos nada con eso</p>
            <button className="btn-ghost mt-4" onClick={() => go('/')}>Limpiar filtros</button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-4 px-5 sm:grid-cols-3">
        {[
          [TruckIcon, 'Envíos a todo el país', 'Gratis desde $60.000. En CABA llega en 24 a 48 h.'],
          [CardIcon, 'Mercado Pago', 'Tarjeta, débito, dinero en cuenta o efectivo. Hasta 3 cuotas.'],
          [MateLogo, 'Curados y listos', 'Los mates de calabaza salen curados. Solo cebá y disfrutá.']
        ].map(([I, t, d]) => (
          <div key={t} className="card p-6"><span className="grid h-12 w-12 place-items-center rounded-full bg-yerba/10 text-yerba"><I width="24" height="24" /></span><p className="mt-3 font-display text-xl">{t}</p><p className="mt-1 text-sm text-ink/65">{d}</p></div>
        ))}
      </section>
    </main>
  )
}
