import { useState } from 'react';
import { STEPS, money, phone } from '../data.js';
import { useApp } from '../store.jsx';
import { Btn, Card, Mut, Price, Reveal, Row, Tag, inp } from '../components/ui.jsx';

function OrderCard({ r, i }) {
  const { me, user, act } = useApp();
  const [text, setText] = useState('');
  const farm = me.role === 'fermer';
  const o = user(farm ? r.buyer : r.farmer);
  const idx = STEPS.indexOf(r.status), ok = idx >= 0;

  const send = async e => { e.preventDefault(); if (await act('chat', { id: r.id, text })) setText(''); };

  return (
    <Reveal i={i}><Card>
      <Row between>
        <h3 className="text-lg font-extrabold">{r.title} · {r.kg} kg</h3>
        <Tag kind={r.status === 'Kutilmoqda' ? 'new' : 'plain'}>{r.status}</Tag>
      </Row>
      <Price>{money(r.sum)}</Price>
      <Mut>{farm ? 'Xaridor' : 'Fermer'}: {o.name} · {r.delivery}</Mut>
      {r.msg && <span>{r.msg}</span>}
      {ok && <>
        <progress className="h-2 w-full accent-green-700" max="4" value={idx + 1} />
        <span>Telefon: <b>{phone(o.phone)}</b></span>
      </>}

      {farm && r.status === 'Kutilmoqda' && (
        <Row>
          <Btn onClick={() => act('accept', { id: r.id }, 'Qabul qilindi')}>Qabul qilish</Btn>
          <Btn variant="danger" onClick={() => act('reject', { id: r.id }, 'Rad etildi')}>Rad etish</Btn>
        </Row>
      )}
      {farm && ok && idx < STEPS.length - 1 && (
        <div><Btn variant="outline" onClick={() => act('step', { id: r.id }, 'Bosqich yangilandi')}>Keyingi bosqich: {STEPS[idx + 1]}</Btn></div>
      )}
      {!farm && r.status === 'Kutilmoqda' && (
        <div><Btn variant="danger" onClick={() => act('cancel', { id: r.id }, 'Bekor qilindi')}>Buyurtmani bekor qilish</Btn></div>
      )}

      {r.chat.map((m, k) => <Mut key={k}><b>{user(m.from).name}:</b> {m.text}</Mut>)}
      <form className="flex gap-2" onSubmit={send}>
        <input className={inp} maxLength="200" placeholder="Xabar yozing" aria-label="Xabar" value={text} onChange={e => setText(e.target.value)} required />
        <Btn variant="outline">Yuborish</Btn>
      </form>

      {!farm && ok && !r.stars && (
        <div>Baho: {[1, 2, 3, 4, 5].map(n => (
          <button key={n} className="px-0.5 text-3xl text-amber-400" aria-label={`${n} yulduz`} onClick={() => act('star', { id: r.id, stars: n }, 'Baho uchun rahmat')}>★</button>
        ))}</div>
      )}
      {r.stars > 0 && <span>Baho: {'★'.repeat(r.stars)}</span>}
    </Card></Reveal>
  );
}

export default function Orders() {
  const { S } = useApp();
  return (
    <>
      <h2 className="text-2xl font-extrabold">Buyurtmalar</h2>
      {S.reqs.map((r, n) => <OrderCard key={r.id} r={r} i={n} />)}
      {!S.reqs.length && <Mut>Hali buyurtma yo'q.</Mut>}
    </>
  );
}
