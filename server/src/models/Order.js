import mongoose from 'mongoose'

const ItemSchema = new mongoose.Schema(
  { productId: String, variantId: String, name: String, variant: String, qty: Number, price: Number },
  { _id: false }
)

const OrderSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true }, // external_reference en Mercado Pago
    status: { type: String, enum: ['pending', 'paid', 'rejected', 'shipped', 'delivered', 'cancelled'], default: 'pending', index: true },
    customer: { name: String, email: String, phone: String, dni: String },
    delivery: { mode: { type: String, enum: ['envio', 'retiro'] }, cp: String, address: String, city: String, province: String, notes: String, zone: String },
    items: [ItemSchema],
    subtotal: Number,
    discount: Number,
    coupon: String,
    shipping: Number,
    total: Number,
    preferenceId: String,
    stockApplied: { type: Boolean, default: false },
    payment: { id: String, status: String, statusDetail: String, method: String, at: Date }
  },
  { timestamps: true }
)

OrderSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret.code
    delete ret._id
    delete ret.stockApplied
    return ret
  }
})

export default mongoose.model('Order', OrderSchema)
