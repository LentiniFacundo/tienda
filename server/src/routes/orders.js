import { Router } from 'express'
import Order from '../models/Order.js'
import { requireAdmin } from './admin.js'
import { syncPayment } from '../orderService.js'

const r = Router()
const STATUSES = ['pending', 'paid', 'rejected', 'shipped', 'delivered', 'cancelled']

// Admin: listado
r.get('/', requireAdmin, async (_req, res) => {
  res.json(await Order.find().sort({ createdAt: -1 }).limit(200))
})

// Público: detalle de una orden para la página de resultado (sin datos sensibles).
// Si llega ?payment_id (viene en la back_url de MP) y la orden sigue pendiente, la sincroniza
// contra la API de Mercado Pago: útil en local, donde el webhook no llega sin un túnel.
r.get('/:code', async (req, res) => {
  let order = await Order.findOne({ code: req.params.code })
  if (!order) return res.status(404).json({ error: 'Orden no encontrada' })
  const pid = req.query.payment_id
  if (pid && order.status === 'pending' && /^\d+$/.test(pid)) {
    try { order = (await syncPayment(pid)) || order } catch (e) { console.warn('sync fallido', e.message) }
  }
  const o = order.toJSON()
  res.json({ ...o, customer: { name: o.customer?.name } })
})

// Admin: cambiar estado (enviado, entregado, cancelado…)
r.patch('/:code', requireAdmin, async (req, res) => {
  const { status } = req.body
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Estado inválido' })
  const o = await Order.findOneAndUpdate({ code: req.params.code }, { status }, { new: true })
  if (!o) return res.status(404).json({ error: 'Orden no encontrada' })
  res.json(o)
})

export default r
