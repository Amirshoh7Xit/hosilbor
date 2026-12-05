import { Component } from 'react';
import { go } from '../router.js';
import { imgSrc } from '../data.js';
import { useApp } from '../store.jsx';

// input, select, textarea uchun umumiy ko'rinish
export const inp = 'w-full rounded-lg border border-green-200 bg-white px-3 py-2';

const VARIANTS = {
  solid: 'bg-green-700 border-green-700 text-white hover:bg-green-800',
  outline: 'border-green-700 text-green-700 hover:bg-green-100',
  quiet: 'border-transparent font-semibold text-slate-800 hover:bg-green-100',
  active: 'border-transparent font-semibold bg-green-200 text-slate-800',
  danger: 'border-red-700 text-red-700 hover:bg-red-50',
};

export function Btn({ variant = 'solid', big = false, className = '', ...rest }) {
  const size = big ? 'py-3 text-lg' : 'py-2';
  return <button className={`rounded-lg border px-4 font-extrabold transition ${size} ${VARIANTS[variant]} ${className}`} {...rest} />;
}

export const Card = ({ className = '', ...rest }) =>
  <div className={`flex min-w-0 flex-col gap-2 rounded-2xl border border-green-200 bg-white p-4 ${className}`} {...rest} />;

export const Field = ({ label, children }) =>
  <label className="flex flex-col gap-1 font-semibold">{label}{children}</label>;

export const Mut = ({ children }) => <span className="text-slate-500">{children}</span>;
export const Price = ({ children }) => <span className="text-lg font-extrabold text-green-700">{children}</span>;

const TAGS = { plain: 'bg-green-100', new: 'bg-amber-300 text-amber-950', no: 'bg-green-100 text-red-700' };
export const Tag = ({ kind = 'plain', children }) =>
  <span className={`w-fit rounded-full px-2 py-0.5 text-xs font-extrabold ${TAGS[kind]}`}>{children}</span>;

export const Grid = ({ children }) =>
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{children}</div>;

export const Row = ({ children, between = false }) =>
  <div className={`flex flex-wrap items-center gap-2 ${between ? 'justify-between' : ''}`}>{children}</div>;

export const Pic = ({ i }) =>
  <img className="aspect-[4/3] w-full bg-green-100 object-cover" src={imgSrc(i)} alt={i.title} />;

export const Stock = ({ i }) => {
  const all = i.qty + i.sold;
  return (
    <>
      <progress className="h-2 w-full accent-green-700" max={all || 1} value={i.qty} aria-label="Qolgan miqdor" />
      <Mut>{i.qty ? <><b>{i.qty} kg qoldi</b> ({all} kg dan)</> : <b>Sotib bo'lindi</b>}</Mut>
    </>
  );
};

export const Back = ({ children = '← Bozorga qaytish' }) =>
  <div><Btn variant="quiet" onClick={() => go('home')}>{children}</Btn></div>;

export const Stat = ({ value, label }) =>
  <Card><Price>{value}</Price><Mut>{label}</Mut></Card>;

export function Table({ head, rows }) {
  if (!rows.length) return <Mut>Hozircha bo'sh.</Mut>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white text-left">
        <thead><tr>{head.map(h => <th key={h} className="border-b border-green-200 px-3 py-2">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, n) => (
            <tr key={n}>{r.map((c, k) => <td key={k} className="border-b border-green-200 px-3 py-2 align-top">{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Toast() {
  const { msg } = useApp();
  return msg ? <div role="status" className="fixed bottom-5 left-1/2 z-20 max-w-[90vw] -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-2.5 text-white">{msg}</div> : null;
}

export class ErrorBoundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="flex flex-col items-start gap-3 p-6">
        <h2 className="text-2xl font-extrabold">Xatolik yuz berdi</h2>
        <p>{String(this.state.err.message)}</p>
        <Btn onClick={() => location.reload()}>Sahifani yangilash</Btn>
      </div>
    );
  }
}
