import { go } from '../router.js';
import { money } from '../data.js';
import { useApp } from '../store.jsx';
import { Mut, Pic, Price, Reveal, Stock } from './ui.jsx';

export default function ProductCard({ i, idx = 0 }) {
  const { me, S, user, rating, act } = useApp();
  return (
    <Reveal i={idx} className="relative flex">
      <button
        className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-green-200 bg-white text-left transition hover:-translate-y-2 hover:shadow-xl [&:hover_img]:scale-110"
        onClick={() => go('item', i.id)}
      >
        <Pic i={i} />
        <div className="flex flex-col gap-1 p-3">
          <h3 className="text-lg font-extrabold">{i.title}</h3>
          <Price>{money(i.price)} / kg</Price>
          <Mut>{i.region}</Mut>
          <Stock i={i} />
          <Mut>{user(i.owner).name} · {rating(i.owner)}</Mut>
          <span className="mt-1 rounded-lg bg-green-700 py-1.5 text-center font-extrabold text-white">{i.qty ? 'Sotib olish' : 'Tugagan'}</span>
        </div>
      </button>
      {me?.role === 'xaridor' && (
        <button
          className="absolute right-2 top-2 h-9 w-9 rounded-full border border-green-200 bg-white text-xl leading-none text-red-600"
          onClick={() => act('fav', { id: i.id })}
          aria-label="Sevimli"
        >
          {S.favs.includes(i.id) ? '♥' : '♡'}
        </button>
      )}
    </Reveal>
  );
}
