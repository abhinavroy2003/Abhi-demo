import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { users } from '@/lib/data';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const user = users.find((u) => u.email === email);
  if (!user) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  const token = signToken({ userId: user.id, isAdmin: user.isAdmin });
  return NextResponse.json({ message: 'Login success', token, user: { id: user.id, name: user.name, email: user.email } });
}
