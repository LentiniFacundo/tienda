import mongoose from 'mongoose'

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error('Falta MONGODB_URI en el .env')
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  console.log('✓ MongoDB conectado')
}
