// Carga (o actualiza) el catálogo de shared/products.js en MongoDB.  npm run seed
import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './db.js'
import Product from './models/Product.js'
import { PRODUCTS } from '../../shared/products.js'

await connectDB()
for (const { id, ...p } of PRODUCTS) {
  await Product.updateOne({ slug: id }, { $set: { ...p, slug: id, active: true } }, { upsert: true })
}
console.log(`✓ ${PRODUCTS.length} productos cargados`)
await mongoose.disconnect()
