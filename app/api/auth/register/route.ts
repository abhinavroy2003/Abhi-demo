import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { users } from '@/lib/data';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();
  if (!name || !email || !password) return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
  if (users.some((u) => u.email === email)) return NextResponse.json({ message: 'Email already exists' }, { status: 409 });
  const user = {
    id: `u${users.length + 1}`,
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    addresses: []
  };
  users.push(user);
  const token = signToken({ userId: user.id });
  return NextResponse.json({ message: 'Registered', token, user: { id: user.id, name, email } });
}
