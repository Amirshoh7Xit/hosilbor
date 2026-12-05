import { go } from '../router.js';
import { useApp } from '../store.jsx';
import { Btn } from './ui.jsx';

export default function Nav({ p }) {
  const { me, S, act } = useApp();
  const unread = S.notes.filter(n => !n.read).length;
  const link = (page, label) => (
    <Btn key={page} variant={p === page ? 'active' : 'quiet'} onClick={() => go(page)}>{label}</Btn>
  );
  const logout = async () => { if (await act('logout')) go('login'); };

  return (
    <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-1.5 px-4 py-2.5">
      <button className="mr-auto text-xl font-extrabold text-green-700" onClick={() => go('home')}><span className="inline-block animate-float">🌱</span> Hosilbor</button>
      {link('home', 'Bozor')}
      {me ? (
        <>
          {me.role === 'fermer' && link('new', '+ Hosil sotaman')}
          {me.role === 'fermer' && link('mine', "E'lonlarim")}
          {me.role === 'admin' ? link('admin', 'Admin panel') : link('reqs', 'Buyurtmalar')}
          <Btn variant={p === 'notes' ? 'active' : 'quiet'} onClick={() => go('notes')} aria-label="Bildirishnomalar">
            🔔{unread > 0 && <span className="ml-1 rounded-full bg-red-600 px-1.5 text-xs text-white">{unread}</span>}
          </Btn>
          <Btn variant="outline" onClick={logout}>Chiqish</Btn>
        </>
      ) : (
        <>
          <Btn onClick={() => go('login')}>Kirish</Btn>
          <Btn variant="outline" onClick={() => go('register')}>Ro'yxatdan o'tish</Btn>
        </>
      )}
    </nav>
  );
}
