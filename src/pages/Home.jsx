import { useMemo } from 'react';
import { go } from '../router.js';
import { CAT, NAMES, REG } from '../data.js';
import { useApp, useDetail } from '../store.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Btn, Grid, Mut, Reveal, Row, inp } from '../components/ui.jsx';

export default function Home() {
  const { me, S, user, filters: f, setFilters } = useApp();
  const set = patch => setFilters(x => ({ ...x, ...patch }));
  useDetail(f.q ? 'Qidiryapti: ' + f.q : '');

  const list = useMemo(() => {
    const l = S.items.filter(i => {
      const o = user(i.owner);
      return o.ok && !o.blocked && (!f.cat || i.cat === f.cat) && (!f.reg || i.region === f.reg)
        && (!f.fav || S.favs.includes(i.id)) && i.title.toLowerCase().includes(f.q.toLowerCase());
    });
    if (f.sort) l.sort((a, b) => (f.sort === 'up' ? a.price - b.price : b.price - a.price));
    return l.sort((a, b) => !a.qty - !b.qty); // tugaganlari oxirida
  }, [S.items, S.users, S.favs, f]); // eslint-disable-line

  const pick = k => {
    set({ q: NAMES[k], cat: '', reg: '', fav: false });
    document.getElementById('market')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section
        className="flex flex-col items-start gap-4 rounded-3xl bg-cover bg-center p-7 text-white md:p-14"
        style={{ backgroundImage: "linear-gradient(95deg, rgba(9,34,18,.94) 35%, rgba(9,34,18,.55)), url(/images/fon.jpg)" }}
      >
        <h1 className="animate-fade-up text-4xl font-extrabold leading-tight md:text-5xl">Dalada pishdi. Xaridor shu yerda.</h1>
        <p className="max-w-xl animate-fade-up text-lg text-green-100 [animation-delay:.15s]">Fermer hosilini e'lon qiladi, restoran, do'kon yoki oila to'g'ridan-to'g'ri buyurtma beradi.</p>
        <div className="flex animate-fade-up flex-wrap items-center gap-2.5 font-extrabold text-green-950 [animation-delay:.3s]">
          <span className="rounded-full bg-white px-3 py-1.5">🧑‍🌾 Fermer</span>
          <span className="w-8 border-t-[3px] border-dashed border-amber-400" />
          <span className="rounded-full bg-white px-3 py-1.5">🚚 Yetkazish</span>
          <span className="w-8 border-t-[3px] border-dashed border-amber-400" />
          <span className="rounded-full bg-white px-3 py-1.5">🛒 Xaridor</span>
        </div>
        <div className="animate-fade-up [animation-delay:.45s]"><Row>
          {!me && <>
            <Btn className="!border-amber-400 !bg-amber-400 !text-amber-950" onClick={() => go('register')}>Ro'yxatdan o'tish</Btn>
            <Btn variant="outline" className="!border-white !text-white hover:!bg-white/10" onClick={() => go('login')}>Kirish</Btn>
          </>}
          {me?.role === 'fermer' && <Btn className="!border-amber-400 !bg-amber-400 !text-amber-950" onClick={() => go('new')}>+ Hosil sotaman</Btn>}
        </Row></div>
      </section>

      <Reveal className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Meva va sabzavotlar</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {Object.keys(NAMES).map(k => (
            <button key={k} className="w-36 shrink-0 rounded-2xl border border-green-200 bg-white p-2 text-left font-extrabold hover:bg-green-100" onClick={() => pick(k)}>
              <img className="mb-1 block w-full rounded-lg" src={`/images/${k}.jpg`} alt="" />{NAMES[k]}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal><h2 id="market" className="text-2xl font-extrabold">Bozordagi hosil</h2></Reveal>
      <div className="grid gap-2.5 sm:grid-cols-3">
        <input className={inp} placeholder="Qidirish" aria-label="Qidirish" value={f.q} onChange={e => set({ q: e.target.value })} />
        <select className={inp} aria-label="Hudud" value={f.reg} onChange={e => set({ reg: e.target.value })}>
          <option value="">Barcha hududlar</option>
          {REG.map(r => <option key={r}>{r}</option>)}
        </select>
        <select className={inp} aria-label="Saralash" value={f.sort} onChange={e => set({ sort: e.target.value })}>
          <option value="">Saralash</option>
          <option value="up">Avval arzoni</option>
          <option value="down">Avval qimmati</option>
        </select>
      </div>
      <Row>
        {['', ...CAT].map(c => (
          <Btn key={c} variant={f.cat === c ? 'solid' : 'outline'} onClick={() => set({ cat: c })}>{c || 'Hammasi'}</Btn>
        ))}
        {me?.role === 'xaridor' && (
          <Btn variant="outline" onClick={() => set({ fav: !f.fav })}>{f.fav ? "Hammasini ko'rsatish" : '♥ Sevimlilar'}</Btn>
        )}
      </Row>
      <Grid>
        {list.map((i, n) => <ProductCard key={i.id} i={i} idx={n} />)}
      </Grid>
      {!list.length && <Mut>Mahsulot topilmadi.</Mut>}
    </>
  );
}
