import { useEffect, useState } from 'react'
import { useRoute } from './lib/router.js'
import { getProducts, DEMO } from './lib/api.js'
import { CartProvider } from './lib/cart.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Checkout from './pages/Checkout.jsx'
import MpSimulator from './pages/MpSimulator.jsx'
import PaymentResult from './pages/PaymentResult.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  const route = useRoute()
  const [products, setProducts] = useState(null)
  const [error, setError] = useState('')

  // recarga el catálogo en cada cambio de ruta (refleja stock actualizado tras un pago o desde el admin)
  useEffect(() => { getProducts().then(setProducts).catch(e => setError(e.message)) }, [route.path])
  useEffect(() => { if (!route.path.startsWith('/producto')) window.scrollTo(0, 0) }, [route.path])

  if (error) return <div className="grid min-h-screen place-items-center p-8 text-center"><div><p className="font-display text-3xl">No pudimos cargar la tienda</p><p className="mt-2 text-ink/60">{error}</p></div></div>
  if (!products) return <div className="grid min-h-screen place-items-center font-display text-3xl italic text-yerba">ronda…</div>

  const [a, b] = route.parts
  // La pantalla simulada de Mercado Pago va sin el layout de la tienda
  if (a === 'mp' && DEMO) return <CartProvider products={products}><MpSimulator orderId={b} /></CartProvider>

  let page
  if (!a) page = <Home products={products} query={route.query} />
  else if (a === 'producto') page = <Product product={products.find(p => p.id === b)} products={products} />
  else if (a === 'checkout') page = <Checkout />
  else if (a === 'pago') page = <PaymentResult kind={b} query={route.query} />
  else if (a === 'admin') page = <Admin products={products} onProducts={setProducts} />
  else page = <main className="py-24 text-center"><p className="font-display text-4xl">Página no encontrada</p><a href="#/" className="btn-primary mt-6">Ir a la tienda</a></main>

  return (
    <CartProvider products={products}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{page}</div>
        <Footer />
      </div>
      <CartDrawer />
    </CartProvider>
  )
}
