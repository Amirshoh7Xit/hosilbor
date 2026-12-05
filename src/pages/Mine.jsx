import { useState } from 'react';
import { STEPS, money, sum } from '../data.js';
import { useApp } from '../store.jsx';
import { Btn, Field, Grid, Mut, Pic, Reveal, Stat, Stock, inp } from '../components/ui.jsx';

// Yozayotgan qiymat saqlanmaguncha qoladi; aks holda serverdagi joriy qoldiq ko'rinadi
function EditForm({ i }) {
  const { act } = useApp();
  const [e, setE] = useState({});
  const price = e.price ?? i.price, qty = e.qty ?? i.qty;
  const save = async ev => { ev.preventDefault(); if (await act('update', { id: i.id, price, qty }, 'Saqlandi')) setE({}); };
  return (
    <form className="flex flex-col gap-2" onSubmit={save}>
      <Field label="Narx (so'm/kg)"><input className={inp} type="number" min="100" value={price} onChange={ev => setE({ ...e, price: ev.target.value })} /></Field>
      <Field label="Qoldiq (kg)"><input className={inp} type="number" min="0" value={qty} onChange={ev => setE({ ...e, qty: ev.target.value })} /></Field>
      <Btn>Saqlash</Btn>
    </form>
  );
}

export default function Mine() {
  const { S, me, user, rating, act } = useApp();
  const items = S.items.filter(i => i.owner === me.id);
  const reqs = S.reqs.filter(r => r.farmer === me.id);
  return (
    <>
      <h2 className="text-2xl font-extrabold">E'lonlarim</h2>
      <Grid>
        <Stat i={0} label="Kutayotgan buyurtma" value={reqs.filter(x => x.status === 'Kutilmoqda').length} />
        <Stat i={1} label="Qabul qilingan savdo" value={money(sum(reqs.filter(x => STEPS.includes(x.status)), x => x.sum))} />
        <Stat i={2} label="Reyting" value={rating(me.id)} />
      </Grid>
      <Grid>
        {items.map((i, n) => (
          <Reveal key={i.id} i={n}><div className="overflow-hidden rounded-2xl border border-green-200 bg-white">
            <Pic i={i} />
            <div className="flex flex-col gap-1.5 p-3">
              <h3 className="text-lg font-extrabold">{i.title}</h3>
              <Stock i={i} />
              <Mut>Buyurtma qilingan: {i.sold} kg</Mut>
              {S.reqs.filter(r => r.item === i.id && !['Rad etildi', 'Bekor qilindi'].includes(r.status)).map(r => (
                <span key={r.id}>{user(r.buyer).name}: <b>{r.kg} kg</b>, {money(r.sum)}</span>
              ))}
              <EditForm i={i} />
              <Btn variant="danger" onClick={() => act('del', { id: i.id }, "E'lon o'chirildi")}>O'chirish</Btn>
            </div>
          </div></Reveal>
        ))}
      </Grid>
      {!items.length && <Mut>Hali e'lon yo'q.</Mut>}
    </>
  );
}
