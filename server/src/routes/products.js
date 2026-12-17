import { Router } from 'express'
import Product from '../models/Product.js'
import { requireAdmin } from './admin.js'

const r = Router()

r.get('/', async (_req, res) => {
  const products = await Product.find({ active: true }).sort({ createdAt: 1 })
  res.json(products)
})

r.get('/:slug', async (req, res) => {
  const p = await Product.findOne({ slug: req.params.slug, active: true })
  if (!p) return res.status(404).json({ error: 'Producto no encontrado' })
  res.json(p)
})

// Admin: editar stock de una variante
r.patch('/:slug/stock', requireAdmin, async (req, res) => {
  const { variantId, stock } = req.body
  const n = Number(stock)
  if (!Number.isInteger(n) || n < 0) return res.status(400).json({ error: 'Stock inválido' })
  const upd = await Product.findOneAndUpdate(
    { slug: req.params.slug, 'variants.id': variantId },
    { $set: { 'variants.$.stock': n } },
    { new: true }
  )
  if (!upd) return res.status(404).json({ error: 'Producto o variante no encontrada' })
  res.json(upd)
})

export default r
