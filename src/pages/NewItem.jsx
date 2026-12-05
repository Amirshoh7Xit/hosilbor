import { useState } from 'react';
import { go } from '../router.js';
import { CAT, NAMES, REG, money, shrink } from '../data.js';
import { useApp, useDetail } from '../store.jsx';
import { Btn, Field, Tag, inp } from '../components/ui.jsx';

export default function NewItem() {
  const { me, act, toast } = useApp();
  const [f, setF] = useState({ title: '', cat: CAT[0], key: '', price: '', qty: '', min: '10', region: me.region || REG[0], desc: '' });
  const [file, setFile] = useState(null);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  useDetail(f.title ? `E'lon yozyapti: ${f.title}${f.qty ? ', ' + f.qty + ' kg' : ''}` : '');

  const p = Number(f.price), q = Number(f.qty);

  const submit = async e => {
    e.preventDefault();
    let photo = '';
    if (file) { try { photo = await shrink(file); } catch { return toast('Rasm ochilmadi'); } }
    if (!photo && !f.key) return toast('Tayyor rasmni tanlang yoki rasm yuklang');
    if (await act('add', { ...f, photo }, "E'lon joylandi")) go('mine');
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <h2 className="text-2xl font-extrabold">Hosil sotish</h2>
      {!me.ok && <Tag kind="new">Admin tasdiqlagach e'loningiz bozorda ko'rinadi</Tag>}
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <Field label="Mahsulot nomi"><input className={inp} maxLength="40" value={f.title} onChange={set('title')} required /></Field>
        <Field label="Turi"><select className={inp} value={f.cat} onChange={set('cat')}>{CAT.map(c => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Tayyor rasm">
          <select className={inp} value={f.key} onChange={set('key')}>
            <option value="">Tanlang</option>
            {Object.keys(NAMES).map(k => <option key={k} value={k}>{NAMES[k]}</option>)}
          </select>
        </Field>
        <Field label="1 kg narxi (so'm)"><input className={inp} type="number" min="100" value={f.price} onChange={set('price')} required /></Field>
        <Field label="Bor miqdor (kg)"><input className={inp} type="number" min="1" value={f.qty} onChange={set('qty')} required /></Field>
        <Field label="Eng kam buyurtma (kg)"><input className={inp} type="number" min="1" value={f.min} onChange={set('min')} required /></Field>
        <Field label="Hudud"><select className={inp} value={f.region} onChange={set('region')}>{REG.map(r => <option key={r}>{r}</option>)}</select></Field>
        <Field label="Tavsif"><textarea className={inp} rows="3" maxLength="300" value={f.desc} onChange={set('desc')} /></Field>
        <Field label="Yoki o'z rasmingiz"><input className={inp} type="file" accept="image/*" onChange={e => setFile(e.target.files[0] || null)} /></Field>
        <div className="flex flex-col gap-0.5 rounded-xl bg-green-100 p-3.5">
          <span>Hammasi sotilsa</span>
          <b className="text-xl text-green-700">{p && q ? `${q} kg × ${money(p)} = ${money(p * q)}` : 'Narx va miqdorni yozing'}</b>
        </div>
        <Btn>E'lonni joylash</Btn>
      </form>
    </div>
  );
}
