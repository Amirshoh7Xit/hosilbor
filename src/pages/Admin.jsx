import { useState } from 'react';
import { good, money, phone, sum, when } from '../data.js';
import { useApp } from '../store.jsx';
import { Btn, Card, Grid, Mut, Row, Stat, Table, Tag, inp } from '../components/ui.jsx';

const TABS = { live: 'Jonli', logs: 'Amallar', orders: 'Buyurtmalar', items: "E'lonlar", users: 'Foydalanuvchilar' };
const h3 = 'text-lg font-extrabold';

function Live() {
  const { S } = useApp();
  const on = S.online.filter(o => o.role !== 'admin');
  return (
    <>
      <Grid>
        {on.map((o, k) => (
          <Card key={k}>
            <b><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-green-500" />{o.name}</b>
            <Mut>{o.role} · {o.device} · {when(o.since).slice(6)} dan beri</Mut>
            <span>Sahifa: <b>{o.page}</b></span>
            {o.detail && <Tag kind="new">{o.detail}</Tag>}
            {o.last && <Mut>Oxirgi amal: {o.last}</Mut>}
          </Card>
        ))}
      </Grid>
      {!on.length && <Mut>Hozir sizdan boshqa hech kim yo'q.</Mut>}
      <h3 className={h3}>So'nggi amallar</h3>
      <Table head={['Vaqt', 'Kim', 'Nima qildi']} rows={S.logs.slice(0, 15).map(l => [when(l.at), l.name, l.text])} />
    </>
  );
}

function Logs({ who, setWho }) {
  const { S } = useApp();
  const [q, setQ] = useState('');
  const key = l => String(l.uid || l.vid.slice(0, 4));
  const people = new Map(); S.logs.forEach(l => people.set(key(l), l.name));
  const rows = S.logs.filter(l => (!who || key(l) === who) && (l.name + ' ' + l.text).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <select className={inp} aria-label="Kim" value={who} onChange={e => setWho(e.target.value)}>
          <option value="">Hamma</option>
          {[...people].map(([k, n]) => <option key={k} value={k}>{n}</option>)}
        </select>
        <input className={inp} placeholder="Qidirish" aria-label="Qidirish" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <Table head={['Vaqt', 'Kim', 'Nima qildi']}
        rows={rows.slice(0, 200).map(l => [when(l.at), <>{l.name}<br /><Mut>{l.role}</Mut></>, l.text])} />
    </>
  );
}

function Orders() {
  const { S, user } = useApp();
  return (
    <Table head={['Vaqt', 'Xaridor → Fermer', 'Mahsulot', 'Summa', 'Holat', 'Izoh va yozishma']}
      rows={S.reqs.map(r => [
        when(r.at),
        <>{user(r.buyer).name}<br />→ {user(r.farmer).name}</>,
        <>{r.title}<br /><b>{r.kg} kg</b></>,
        money(r.sum),
        <>{r.status}{r.stars > 0 && <><br />{'★'.repeat(r.stars)}</>}</>,
        <>{r.delivery}{r.msg && <><br />{r.msg}</>}{r.chat.map((m, k) => <span key={k}><br /><b>{user(m.from).name}:</b> {m.text}</span>)}</>,
      ])} />
  );
}

function Items() {
  const { S, user, act } = useApp();
  return (
    <Table head={['Mahsulot', 'Fermer', 'Narx', 'Qoldiq', 'Buyurtma', '']}
      rows={S.items.map(i => [i.title, user(i.owner).name, money(i.price), i.qty + ' kg', i.sold + ' kg',
        <Btn variant="danger" onClick={() => act('remove', { id: i.id }, "E'lon o'chirildi")}>O'chirish</Btn>])} />
  );
}

function Users({ openLogs }) {
  const { S, act } = useApp();
  const others = S.users.filter(u => u.role !== 'admin');
  const wait = others.filter(u => u.role === 'fermer' && !u.ok);
  return (
    <>
      <Card>
        <Row between>
          <span>Yangi fermerni qo'lda tasdiqlash: <b>{S.settings.approval ? 'yoqilgan' : "o'chirilgan"}</b></span>
          <Btn variant="outline" onClick={() => act('setting', {}, 'Saqlandi')}>{S.settings.approval ? "O'chirish" : 'Yoqish'}</Btn>
        </Row>
      </Card>
      {wait.map(u => (
        <Card key={u.id}>
          <Row between>
            <b>{u.name} tasdiq kutyapti</b>
            <Row>
              <Btn onClick={() => act('approve', { id: u.id }, 'Tasdiqlandi')}>Tasdiqlash</Btn>
              <Btn variant="danger" onClick={() => act('deny', { id: u.id }, 'Ariza rad etildi')}>Rad etish</Btn>
            </Row>
          </Row>
        </Card>
      ))}
      <Table head={['Ism', 'Telefon', 'Rol va hudud', 'Faoliyat', '']}
        rows={others.map(u => {
          const o = S.reqs.filter(r => good(r) && (r.buyer === u.id || r.farmer === u.id));
          return [
            <>{u.name}{u.blocked && <> <Tag kind="no">blok</Tag></>}</>,
            phone(u.phone),
            <>{u.role}<br />{u.region}</>,
            <>{o.length} buyurtma<br />{money(sum(o, r => r.sum))}</>,
            <Row>
              <Btn variant="outline" onClick={() => openLogs(String(u.id))}>Amallari</Btn>
              <Btn variant="danger" onClick={() => act('block', { id: u.id }, 'Saqlandi')}>{u.blocked ? 'Ochish' : 'Bloklash'}</Btn>
            </Row>,
          ];
        })} />
    </>
  );
}

export default function Admin() {
  const { S } = useApp();
  const [tab, setTab] = useState('live');
  const [who, setWho] = useState('');
  const ok = S.reqs.filter(good);
  return (
    <>
      <h2 className="text-2xl font-extrabold">Admin panel</h2>
      <Grid>
        <Stat i={0} label="Hozir saytda" value={S.online.filter(o => o.role !== 'admin').length} />
        <Stat i={1} label="Foydalanuvchi" value={S.users.filter(u => u.role !== 'admin').length} />
        <Stat i={2} label="E'lon" value={S.items.length} />
        <Stat i={3} label="Buyurtma" value={S.reqs.length} />
        <Stat i={4} label="Buyurtma qilingan" value={sum(ok, r => r.kg) + ' kg'} />
        <Stat i={5} label="Buyurtma summasi" value={money(sum(ok, r => r.sum))} />
      </Grid>
      <Row>
        {Object.entries(TABS).map(([k, l]) => <Btn key={k} variant={tab === k ? 'solid' : 'outline'} onClick={() => setTab(k)}>{l}</Btn>)}
      </Row>
      <div className="flex flex-col gap-3.5">
        {tab === 'live' && <Live />}
        {tab === 'logs' && <Logs who={who} setWho={setWho} />}
        {tab === 'orders' && <Orders />}
        {tab === 'items' && <Items />}
        {tab === 'users' && <Users openLogs={id => { setWho(id); setTab('logs'); }} />}
      </div>
    </>
  );
}
