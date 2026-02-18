'use client';
import { useState } from 'react';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const submit = async () => {
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const res = await fetch(endpoint, { method: 'POST', body: JSON.stringify({ email, password, name }) });
    const data = await res.json();
    if (data.token) localStorage.setItem('token', data.token);
    alert(data.message || 'Success');
  };

  const forgotPassword = async () => {
    const res = await fetch('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <section className="section" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="card card-body">
        <h1>{isRegister ? 'Register' : 'Login'}</h1>
        {isRegister && <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Name" />}
        <input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <button className="btn" onClick={submit}>{isRegister ? 'Create Account' : 'Login'}</button>
        <button className="btn outline" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Already have an account?' : 'New user? Register'}
        </button>
        <button className="btn outline" onClick={forgotPassword}>Forgot Password</button>
      </div>
    </section>
  );
}
