import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './db.js'
import products from './routes/products.js'
import orders from './routes/orders.js'
import checkout from './routes/checkout.js'
import webhooks from './routes/webhooks.js'

const app = express()
const origins = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean)
app.use(cors(origins.length ? { origin: origins } : {}))
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (_req, res) => res.json({ ok: true, mp: !!process.env.MP_ACCESS_TOKEN }))
app.use('/api/products', products)
app.use('/api/orders', orders)
app.use('/api/checkout', checkout)
app.use('/api/webhooks', webhooks)

app.use((req, res) => res.status(404).json({ error: `No existe ${req.method} ${req.path}` }))
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Error interno' })
})

const port = Number(process.env.PORT) || 4000
connectDB()
  .then(() => app.listen(port, () => console.log(`✓ API Ronda en http://localhost:${port}`)))
  .catch(e => { console.error('No se pudo iniciar:', e.message); process.exit(1) })
