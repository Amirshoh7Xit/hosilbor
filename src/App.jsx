import { useEffect } from 'react';
import { useRoute, go } from './router.js';
import { AppProvider, useApp } from './store.jsx';
import { Bg, ErrorBoundary, Mut, Toast } from './components/ui.jsx';
import Nav from './components/Nav.jsx';
import Home from './pages/Home.jsx';
import ItemPage from './pages/ItemPage.jsx';
import { Login, Register } from './pages/Auth.jsx';
import NewItem from './pages/NewItem.jsx';
import Mine from './pages/Mine.jsx';
import Orders from './pages/Orders.jsx';
import Notes from './pages/Notes.jsx';
import Admin from './pages/Admin.jsx';

const PAGES = { home: Home, item: ItemPage, login: Login, register: Register, new: NewItem, mine: Mine, reqs: Orders, notes: Notes, admin: Admin };
const NAMES = { home: 'Bozor', item: 'Mahsulot', login: 'Kirish', register: "Ro'yxatdan o'tish", new: "Yangi e'lon", mine: "E'lonlarim", reqs: 'Buyurtmalar', notes: 'Bildirishnomalar', admin: 'Admin panel' };
// kim qaysi sahifaga kira oladi
const NEEDS = { new: 'fermer', mine: 'fermer', admin: 'admin', reqs: 'user', notes: 'any' };

function allowed(page, me) {
  const need = NEEDS[page];
  if (!need) return true;
  if (!me) return false;
  return need === 'any' || (need === 'user' ? me.role !== 'admin' : me.role === need);
}

function Shell() {
  const { me, ready, activity, item } = useApp();
  const route = useRoute();
  const ok = !!PAGES[route.p] && allowed(route.p, me);
  const p = ok ? route.p : 'home';
  const Page = PAGES[p];

  const title = p === 'item' ? 'Mahsulot: ' + (item(route.id)?.title || '') : NAMES[p];
  useEffect(() => { activity.current.page = title; });
  useEffect(() => { window.scrollTo(0, 0); }, [route.p, route.id]);
  // ruxsat yo'q sahifada turgan bo'lsa, bosh sahifaga o'tkazamiz
  useEffect(() => { if (ready && !ok) go('home'); }, [ready, ok]);

  return (
    <>
      <Bg />
      <header className="sticky top-0 z-10 border-b border-green-200 bg-white/90 backdrop-blur"><Nav p={p} /></header>
      <main className="mx-auto flex max-w-5xl flex-col gap-7 px-4 pb-12 pt-7">
        {ready ? <div key={p + (route.id ?? '')} className="flex animate-fade-up flex-col gap-7"><Page id={route.id} /></div> : <Mut>Yuklanmoqda…</Mut>}
      </main>
      <footer className="border-t border-green-200 py-4 text-sm text-slate-500">
        <div className="mx-auto max-w-5xl px-4">
          Hosilbor. Saytdagi amallar (ochilgan sahifalar, buyurtmalar, e'lonlar, yozishmalar, qidiruv va to'ldirilayotgan miqdor) administratorga ko'rinadi.
          Rasmlar: <a className="underline" href="https://github.com/fruits-360/fruits-360-original-size">Fruits-360</a>, Mihai Oltean, CC BY-SA 4.0 (qayta ishlangan).
        </div>
      </footer>
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Shell />
      </AppProvider>
    </ErrorBoundary>
  );
}
