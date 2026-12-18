import { useState, useEffect } from 'react'; import api, { parseError } from '../services/api'; import useFetch from '../hooks/useFetch'; import { useLang } from '../hooks/useLang.jsx';
const Row = ({ k, v, cls }) => <div className="kv"><span>{k}</span><b className={cls}>{v}</b></div>;
const Pager = ({ d, set }) => d && d.pages > 1 && <div className="pager"><button className="btn ghost sm" disabled={d.page <= 1} onClick={() => set(d.page - 1)}>Prev</button><span>{d.page} / {d.pages}</span><button className="btn ghost sm" disabled={d.page >= d.pages} onClick={() => set(d.page + 1)}>Next</button></div>;

export function PlacesCard() {
  const { t } = useLang(), states = useFetch('/places/states'); const [state, setState] = useState(''), [cat, setCat] = useState(''), [q, setQ] = useState(''), [page, setPage] = useState(1);
  const [dq, setDq] = useState(''); useEffect(() => { const i = setTimeout(() => { setDq(q); setPage(1); }, 300); return () => clearTimeout(i); }, [q]);
  const places = useFetch('/places', { state, category: cat || undefined, q: dq || undefined, page, limit: 4 }, !state);
  return (<div className="card"><h3>{t('search')}</h3>
    <select className="input" value={state} onChange={e => { setState(e.target.value); setPage(1); }}><option value="">{t('selectState')}</option>{states.data?.map(s => <option key={s}>{s}</option>)}</select>
    {state && <><div className="row mt"><input className="input" placeholder="Search by name" value={q} onChange={e => setQ(e.target.value)} />
      <select className="input" value={cat} onChange={e => { setCat(e.target.value); setPage(1); }}><option value="">All</option>{['police', 'hospital', 'attraction', 'embassy'].map(c => <option key={c}>{c}</option>)}</select></div>
      {places.loading ? <p className="muted">Loading...</p> : places.data?.data.length ? places.data.data.map(p => <div key={p._id} className="place"><b>{p.name}</b><small className="muted"> {p.category}</small>{p.description && <p className="muted sm-t">{p.description}</p>}</div>) : <p className="muted">No places found for these filters.</p>}
      <Pager d={places.data} set={setPage} /></>}</div>);
}

export function HealthCard({ user, patchMe }) {
  const { t } = useLang(); const h = user?.health || 'Normal';
  return (<div className="card"><h3>{t('monitor')}</h3><p className="muted">{t('monitorSub')}</p>
    <Row k="Device Status" v="Connected" cls="g" />
    <div className="kv"><span>Health</span><select className={'inline ' + (h === 'Normal' ? 'g' : 'red-t')} value={h} onChange={e => patchMe({ health: e.target.value })}>{['Normal', 'Needs Attention', 'Emergency'].map(x => <option key={x}>{x}</option>)}</select></div></div>);
}

export function ShareCard({ user, patchMe, notify }) {
  const { t } = useLang(), list = useFetch('/contacts'); const [open, setOpen] = useState(false), [form, setForm] = useState({ name: '', phone: '', relation: 'Family' }), [editId, setEditId] = useState(null), [errs, setErrs] = useState({});
  const save = async e => {
    e.preventDefault(); setErrs({});
    try { editId ? await api.put('/contacts/' + editId, form) : await api.post('/contacts', form); setForm({ name: '', phone: '', relation: 'Family' }); setEditId(null); list.reload(); notify(editId ? 'Contact updated' : 'Contact added'); }
    catch (er) { const p = parseError(er); setErrs(Object.keys(p.fields).length ? p.fields : { form: p.message }); }
  };
  const del = async id => { if (!confirm('Remove this contact?')) return; await api.delete('/contacts/' + id); list.reload(); notify('Contact removed'); };
  const on = !!user?.sharing;
  return (<div className="card"><h3>{t('share')}</h3><p className="muted">{t('shareSub')}</p>
    <div className="kv"><span>Sharing Status</span><button className={'link ' + (on ? 'g' : 'muted')} onClick={() => patchMe({ sharing: !on })}>{on ? 'Active' : 'Inactive'}</button></div>
    <div className="kv"><span>Contacts</span><button className="link" onClick={() => setOpen(!open)}>{list.data?.length ?? 0}</button></div>
    {open && <div className="mt">{list.data?.map(c => <div key={c._id} className="place row-sb"><span><b>{c.name}</b> <small className="muted">{c.relation} · {c.phone}</small></span>
      <span><button className="link" onClick={() => { setEditId(c._id); setForm({ name: c.name, phone: c.phone, relation: c.relation }); }}>Edit</button> <button className="link red-t" onClick={() => del(c._id)}>Delete</button></span></div>)}
      <form onSubmit={save} noValidate className="mt">{['name', 'phone', 'relation'].map(f => <div key={f}><input className={'input' + (errs[f] ? ' bad' : '')} placeholder={f[0].toUpperCase() + f.slice(1)} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />{errs[f] && <small className="err">{errs[f]}</small>}</div>)}
        {errs.form && <small className="err">{errs.form}</small>}<div className="row"><button className="btn green sm">{editId ? 'Save changes' : 'Add contact'}</button>{editId && <button type="button" className="btn ghost sm" onClick={() => { setEditId(null); setForm({ name: '', phone: '', relation: 'Family' }); }}>Cancel</button>}</div></form></div>}</div>);
}

export function NearbyCard() {
  const { t } = useLang(); const [pos, setPos] = useState(null); const d = useFetch('/places/nearby', pos, !pos);
  useEffect(() => { navigator.geolocation?.getCurrentPosition(p => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }), () => setPos({ lat: 28.6139, lng: 77.209 })); }, []); // falls back to New Delhi
  const line = (p, label, cls) => <p className={cls}>{label}: {p ? `${p.km}km` : '—'}{p && <small className="muted"> {p.name}</small>}</p>;
  return (<div className="card"><h3>{t('nearby')}</h3><p className="muted">{t('nearbySub')}</p><hr />{line(d.data?.police, 'Police Station', 'b-t')}{line(d.data?.hospital, 'Hospital', 'g')}</div>);
}

const TIPS = [['❤️', 'Trust Your Instincts', 'If something feels wrong, move to a safe, public area'], ['📱', 'Stay Connected', 'Keep your phone charged and share your location with family'], ['🪪', 'Keep Documents Safe', 'Carry copies of your ID and keep originals in a secure place'], ['🚖', 'Use Registered Transport', 'Prefer prepaid taxis and licensed guides']];
export function TipsCard() {
  const { t } = useLang(), [i, setI] = useState(0); useEffect(() => { const x = setInterval(() => setI(n => (n + 1) % TIPS.length), 6000); return () => clearInterval(x); }, []);
  const [icon, title, body] = TIPS[i];
  return (<div className="card"><h3>{t('tips')}</h3><div className="tip"><span>{icon}</span><div><b>{title}</b><p className="muted">{body}</p></div></div></div>);
}

export function AlertsCard({ refreshKey, notify, refreshMe }) {
  const [status, setStatus] = useState(''), [type, setType] = useState(''), [page, setPage] = useState(1);
  const a = useFetch('/alerts', { status: status || undefined, type: type || undefined, page, limit: 5, k: refreshKey });
  const resolve = async x => { await api.patch('/alerts/' + x._id, { status: x.status === 'active' ? 'resolved' : 'active' }); a.reload(); refreshMe(); notify('Alert updated'); };
  const del = async id => { if (!confirm('Delete this alert?')) return; await api.delete('/alerts/' + id); a.reload(); refreshMe(); notify('Alert deleted'); };
  return (<div className="card wide"><div className="row-sb"><h3>My Alerts</h3><div className="row"><select className="input sm" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}><option value="">All status</option><option>active</option><option>resolved</option></select>
    <select className="input sm" value={type} onChange={e => { setType(e.target.value); setPage(1); }}><option value="">All types</option>{['sos', 'medical', 'theft', 'lost', 'other'].map(x => <option key={x}>{x}</option>)}</select></div></div>
    {a.error && <p className="err">{a.error}</p>}
    {a.data?.data.length === 0 && <p className="muted">No alerts yet. If you need help, press the Emergency Alert button.</p>}
    {a.data?.data.map(x => <div key={x._id} className="place row-sb"><span><b className={x.status === 'active' ? 'red-t' : 'g'}>{x.type.toUpperCase()}</b> <small className="muted">{new Date(x.createdAt).toLocaleString()} · {x.status}</small></span>
      <span><button className="link" onClick={() => resolve(x)}>{x.status === 'active' ? 'Mark resolved' : 'Reopen'}</button> <button className="link red-t" onClick={() => del(x._id)}>Delete</button></span></div>)}
    <Pager d={a.data} set={setPage} /></div>);
}
