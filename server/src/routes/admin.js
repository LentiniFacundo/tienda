export function requireAdmin(req, res, next) {
  const pin = process.env.ADMIN_PIN || '1234'
  if (req.get('x-admin-pin') !== pin) return res.status(401).json({ error: 'PIN incorrecto' })
  next()
}
