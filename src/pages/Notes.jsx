import { useEffect } from 'react';
import { useApp } from '../store.jsx';
import { Card, Mut } from '../components/ui.jsx';

export default function Notes() {
  const { S, act } = useApp();
  const unread = S.notes.filter(n => !n.read).length;
  // sahifa ochilganda xabarlar o'qilgan deb belgilanadi
  useEffect(() => { if (unread) act('read'); }, [unread]); // eslint-disable-line
  return (
    <>
      <h2 className="text-2xl font-extrabold">Bildirishnomalar</h2>
      {S.notes.map((n, k) => <Card key={k}><span>{n.text}</span></Card>)}
      {!S.notes.length && <Mut>Xabar yo'q.</Mut>}
    </>
  );
}
