import mongoose from 'mongoose'

const VariantSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    priceDelta: { type: Number, default: 0 },
    stock: { type: Number, default: 0, min: 0 },
    color: String
  },
  { _id: false, id: false }
)

const ProductSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    badge: String,
    art: String,
    palette: [String],
    short: String,
    description: String,
    details: [String],
    optionName: String,
    variants: { type: [VariantSchema], default: [] },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
)

// El front usa `id` = slug
ProductSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret.slug
    delete ret._id
    return ret
  }
})

export default mongoose.model('Product', ProductSchema)
