// ---------- models/User.js ----------
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  lastLogin: Date,
  lastLoginIP: String,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  avatar: String,
  role: { type: String, enum: ['superadmin', 'admin', 'staff'], default: 'staff' }
}, {timestamps: true})

export default mongoose.model('User', userSchema)