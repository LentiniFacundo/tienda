import crypto from 'node:crypto'
import { MercadoPagoConfig, Preference, Payment } from 'mercadopago'

let client
export function mp() {
  if (!process.env.MP_ACCESS_TOKEN) throw new Error('Falta MP_ACCESS_TOKEN en el .env')
  client ??= new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN, options: { timeout: 8000 } })
  return { preference: new Preference(client), payment: new Payment(client) }
}

// Valida la firma x-signature de los webhooks de Mercado Pago.
// https://www.mercadopago.com.ar/developers/es/docs/your-integrations/notifications/webhooks
export function validSignature(req, dataId) {
  const secret = process.env.MP_WEBHOOK_SECRET
  if (!secret) return true // sin clave configurada no se valida (solo para desarrollo)
  const sig = req.get('x-signature') || ''
  const requestId = req.get('x-request-id') || ''
  const parts = Object.fromEntries(sig.split(',').map(p => p.trim().split('=')))
  if (!parts.ts || !parts.v1) return false
  const id = /^[a-z0-9]+$/i.test(String(dataId)) ? String(dataId).toLowerCase() : dataId
  let manifest = ''
  if (id) manifest += `id:${id};`
  if (requestId) manifest += `request-id:${requestId};`
  manifest += `ts:${parts.ts};`
  const hmac = crypto.createHmac('sha256', secret).update(manifest).digest('hex')
  try { return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(parts.v1)) } catch { return false }
}
