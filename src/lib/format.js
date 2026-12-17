const fmt = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })
export const money = n => fmt.format(n || 0)
export const dateTime = iso => new Date(iso).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
export const STATUS = {
  pending: { label: 'Pago pendiente', cls: 'bg-amber-100 text-amber-800' },
  paid: { label: 'Pagado', cls: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'Rechazado', cls: 'bg-red-100 text-red-700' },
  shipped: { label: 'Enviado', cls: 'bg-sky-100 text-sky-800' },
  delivered: { label: 'Entregado', cls: 'bg-ink/10 text-ink' },
  cancelled: { label: 'Cancelado', cls: 'bg-ink/10 text-ink/50 line-through' }
}
