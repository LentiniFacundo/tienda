import { Router } from 'express'
import { validSignature } from '../mercadopago.js'
import { syncPayment } from '../orderService.js'

const r = Router()

// POST /api/webhooks/mercadopago
// Mercado Pago avisa { type: 'payment', data: { id } } (o ?topic=payment&id= en el formato viejo).
// Nunca confiamos en el body: consultamos el pago a la API y marcamos la orden como pagada.
r.post('/mercadopago', async (req, res) => {
  const type = req.body?.type || req.query.type || req.query.topic
  const id = req.body?.data?.id || req.query['data.id'] || req.query.id
  if (!validSignature(req, req.query['data.id'] || id)) return res.sendStatus(401)
  res.sendStatus(200) // responder rápido; MP reintenta si no recibe 200/201

  if (type !== 'payment' || !id) return
  try {
    const order = await syncPayment(id)
    if (order) console.log(`💳 Pago ${id} → orden ${order.code}: ${order.status}`)
  } catch (e) {
    console.error('Error procesando webhook MP:', e?.message || e)
  }
})

export default r
