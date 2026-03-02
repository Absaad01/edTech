import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'student'], default: 'student' },
    subscriptionStatus: { type: String, enum: ['inactive', 'active'], default: 'inactive' },
    subscriptionType: { type: String, enum: ['monthly', 'yearly', 'none'], default: 'none' },
    progress: { type: Map, of: Number, default: {} }
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
