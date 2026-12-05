import { useState } from 'react';
import { go } from '../router.js';
import { money } from '../data.js';
import { useApp, useDetail } from '../store.jsx';
import { Back, Btn, Card, Field, Mut, Pic, Price, Row, Stock, inp } from '../components/ui.jsx';

export default function ItemPage({ id }) {
  const { me, item, user, rating, act, toast } = useApp();
  const i = item(id);
  const least = i ? Math.min(i.min, i.qty) : 1;
  const [kg, setKg] = useState(() => (i ? String(Math.min(Math.max(100, least), i.qty)) : ''));
  const [dl, setDl] = useState('deliver');
  const [msg, setMsg] = useState('');

  const n = Number(kg);
  const ok = !!i && kg !== '' && Number.isInteger(n) && n >= least && n <= i.qty;
  useDetail(i && i.qty ? `${kg || 0} kg hisoblayapti = ${ok ? money(n * i.price) : '—'}` : '');

  if (!i) return <><p>Bu e'lon endi yo'q.</p><Back /></>;

  const quick = [50, 100, 200, i.qty].filter((x, k, l) => x >= least && x <= i.qty && l.indexOf(x) === k);

  const submit = async e => {
    e.preventDefault();
    if (!me) return go('login');
    if (!ok) return toast(`${least} dan ${i.qty} kg gacha butun son yozing`);
    if (await act('request', { id: i.id, kg: n, delivery: dl, msg }, 'Buyurtma fermerga yuborildi')) go('reqs');
  };

  return (
    <>
      <Back />
      <div className="grid items-start gap-4 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-green-200 bg-white">
          <Pic i={i} />
          <div className="flex flex-col gap-1.5 p-4">
            <h2 className="text-2xl font-extrabold">{i.title}</h2>
            <Price>{money(i.price)} / kg</Price>
            <p>{i.desc}</p>
            <Stock i={i} />
            <Mut>{i.region} · eng kami {least} kg</Mut>
            <Mut>Fermer: {user(i.owner).name} · {rating(i.owner)}</Mut>
          </div>
        </div>

        <Card>
          <h3 className="text-lg font-extrabold">Qancha olasiz?</h3>
          {!i.qty ? <p>Bu mahsulot sotib bo'lindi.</p>
            : me && me.role !== 'xaridor' ? <Mut>Sotib olish uchun xaridor akkauntidan kiring.</Mut>
            : (
              <form className="flex flex-col gap-3" onSubmit={submit}>
                <Field label="Miqdor (kg)">
                  <input className={inp} type="number" min={least} max={i.qty} step="1" value={kg} onChange={e => setKg(e.target.value)} required />
                </Field>
                <input className="w-full accent-green-700" type="range" min={least} max={i.qty} value={ok ? n : least} onChange={e => setKg(e.target.value)} aria-label="Miqdorni surish" />
                <Row>
                  {quick.map(x => (
                    <Btn key={x} type="button" variant="outline" onClick={() => setKg(String(x))}>
                      {x === i.qty ? `Hammasi (${x} kg)` : `${x} kg`}
                    </Btn>
                  ))}
                </Row>
                <div className="flex flex-col gap-0.5 rounded-xl bg-green-100 p-3.5">
                  <span>{n || 0} kg × {money(i.price)}</span>
                  <b className="text-3xl text-green-700">{ok ? money(n * i.price) : '—'}</b>
                  <span>{ok ? `Sizdan keyin ${i.qty - n} kg qoladi` : `${least} dan ${i.qty} kg gacha butun son yozing`}</span>
                </div>
                {me ? (
                  <>
                    <Field label="Qabul qilish">
                      <select className={inp} value={dl} onChange={e => setDl(e.target.value)}>
                        <option value="deliver">Yetkazib berish kerak</option>
                        <option value="pickup">O'zim olib ketaman</option>
                      </select>
                    </Field>
                    <Field label="Manzil yoki izoh">
                      <textarea className={inp} rows="3" maxLength="300" value={msg} onChange={e => setMsg(e.target.value)} />
                    </Field>
                    <Mut>To'lov saytda olinmaydi, fermer bilan kelishiladi. Yetkazish narxi jami summaga kirmagan.</Mut>
                    <Btn big>Sotib olish</Btn>
                  </>
                ) : <Btn big type="button" onClick={() => go('login')}>Sotib olish uchun kiring</Btn>}
              </form>
            )}
        </Card>
      </div>
    </>
  );
}
