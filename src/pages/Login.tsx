import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, User as UserIcon } from 'lucide-react';
import { useStore } from '../store';

export default function Login() {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('arjun@example.com');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [msg, setMsg] = useState<{ t: 'err' | 'ok' | 'info'; m: string } | null>(null);
  const { signIn, register } = useStore();
  const nav = useNavigate();
  const up = mode === 'up';

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !pw || (up && !name.trim())) return setMsg({ t: 'err', m: 'Please fill in all required fields.' });
    if (!/\S+@\S+\.\S+/.test(email)) return setMsg({ t: 'err', m: 'Enter a valid email address.' });
    if (up) {
      if (pw.length < 6) return setMsg({ t: 'err', m: 'Password must be at least 6 characters.' });
      if (pw !== pw2) return setMsg({ t: 'err', m: 'Passwords do not match.' });
    }
    const err = up ? register(name, email, pw) : signIn(email, pw);
    if (err) return setMsg({ t: 'err', m: err });
    setMsg({ t: 'ok', m: up ? 'Account created. Welcome to NEXORA!' : 'Signed in. Redirecting…' });
    setTimeout(() => nav('/'), 700);
  };
  const flip = () => { setMode(up ? 'in' : 'up'); setMsg(null); setPw(''); setPw2(''); if (!up) setEmail(''); else setEmail('arjun@example.com'); };

  return (
    <main className="login">
      <Link to="/" className="login-mark" aria-label="NEXORA home">N</Link>
      <h1>{up ? 'Create your account' : 'Welcome Back'}</h1>
      <p className="muted">{up ? 'Join NEXORA to save a wishlist and fill your bag' : 'Sign in to your NEXORA account'}</p>
      <form onSubmit={submit} noValidate>
        {up && <label>Full Name<span className="field"><UserIcon size={22} /><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" /></span></label>}
        <label>Email Address
          <span className="field"><Mail size={22} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></span>
        </label>
        <label><span className="lab-row">Password {!up && <button type="button" className="link" onClick={() => setMsg({ t: 'info', m: 'Password recovery is not part of this demo.' })}>Forgot Password?</button>}</span>
          <span className="field"><Lock size={22} /><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={up ? 'new-password' : 'current-password'} placeholder="••••••••" /></span>
        </label>
        {up && <label>Confirm Password<span className="field"><Lock size={22} /><input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" placeholder="••••••••" /></span></label>}
        {msg && <p className={`form-msg ${msg.t}`} role="alert">{msg.m}</p>}
        <button className="cta-blue wide" type="submit">{up ? 'Create Account' : 'Sign In'} <ArrowRight size={22} /></button>
      </form>
      <p className="muted small">{up ? 'Already have an account?' : "Don't have an account?"} <button className="link" onClick={flip}>{up ? 'Sign in' : 'Create an account'}</button></p>
      {!up && <p className="demo">Demo User: arjun@example.com | Pass: User@123</p>}
    </main>
  );
}
