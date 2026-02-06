// ---------- models/User.js ----------
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['superadmin', 'admin', 'staff'], default: 'staff' }
})

export default mongoose.model('User', userSchema)