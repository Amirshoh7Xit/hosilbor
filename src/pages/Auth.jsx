import { useState } from 'react';
import { go } from '../router.js';
import { REG } from '../data.js';
import { useApp } from '../store.jsx';
import { Btn, Field, Mut, Row, inp } from '../components/ui.jsx';

const form = 'flex flex-col gap-3';

export function Login() {
  const { act } = useApp();
  const [ph, setPh] = useState(''), [pw, setPw] = useState('');
  const enter = async (phone, pass) => {
    const d = await act('login', { phone, pass });
    if (d) go(d.users.find(u => u.id === d.me)?.role === 'admin' ? 'admin' : 'home');
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <h2 className="text-2xl font-extrabold">Kirish</h2>
      <Mut>Sinov uchun demo akkauntlar:</Mut>
      <Row>
        <Btn variant="outline" onClick={() => enter('901111111', 'demo12345')}>🧑‍🌾 Fermer</Btn>
        <Btn variant="outline" onClick={() => enter('905555555', 'demo12345')}>🛒 Xaridor</Btn>
      </Row>
      <form className={form} onSubmit={e => { e.preventDefault(); enter(ph, pw); }}>
        <Field label="Telefon"><input className={inp} value={ph} onChange={e => setPh(e.target.value)} autoComplete="username" required /></Field>
        <Field label="Parol"><input className={inp} type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required /></Field>
        <Btn>Kirish</Btn>
      </form>
      <div><Btn variant="quiet" onClick={() => go('register')}>Ro'yxatdan o'tish</Btn></div>
    </div>
  );
}

export function Register() {
  const { act } = useApp();
  const [f, setF] = useState({ name: '', phone: '', pass: '', role: 'xaridor', region: REG[0] });
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    if (await act('register', f, 'Akkaunt ochildi')) go('home');
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <h2 className="text-2xl font-extrabold">Ro'yxatdan o'tish</h2>
      <form className={form} onSubmit={submit}>
        <Field label="Ism"><input className={inp} maxLength="50" value={f.name} onChange={set('name')} required /></Field>
        <Field label="Telefon (9 ta raqam)"><input className={inp} inputMode="tel" value={f.phone} onChange={set('phone')} required /></Field>
        <Field label="Parol (kamida 8 belgi)"><input className={inp} type="password" minLength="8" value={f.pass} onChange={set('pass')} autoComplete="new-password" required /></Field>
        <Field label="Kimsiz?">
          <select className={inp} value={f.role} onChange={set('role')}><option value="xaridor">Xaridor</option><option value="fermer">Fermer</option></select>
        </Field>
        <Field label="Hudud">
          <select className={inp} value={f.region} onChange={set('region')}>{REG.map(r => <option key={r}>{r}</option>)}</select>
        </Field>
        <Btn>Akkaunt ochish</Btn>
      </form>
    </div>
  );
}
