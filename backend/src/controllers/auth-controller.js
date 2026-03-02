import { z } from 'zod';
import { User } from '../models/User.js';
import { hashPassword, signToken, verifyPassword } from '../services/auth-service.js';

const signupSchema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) });

export async function signup(req, res) {
  const payload = signupSchema.parse(req.body);
  const existing = await User.findOne({ email: payload.email });
  if (existing) return res.status(409).json({ message: 'Email already exists' });

  const user = await User.create({ ...payload, password: await hashPassword(payload.password) });
  return res.status(201).json({ token: signToken(user), user: { id: user._id, name: user.name, role: user.role } });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await verifyPassword(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  return res.json({ token: signToken(user), user: { id: user._id, name: user.name, role: user.role } });
}
