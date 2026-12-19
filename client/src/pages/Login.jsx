import { useState, useEffect } from 'react'; import { useNavigate, Navigate } from 'react-router-dom';
import api, { parseError } from '../services/api'; import { useAuth } from '../hooks/useAuth.jsx'; import { useLang } from '../hooks/useLang.jsx'; import { Logo } from '../components/Header.jsx';
const METHOD = 'aadhaar';
export default function Login() {
  const { token, login } = useAuth(), { t } = useLang(), nav = useNavigate();
  const [id, setId] = useState(''), [otp, setOtp] = useState('');
  const [errs, setErrs] = useState({}), [msg, setMsg] = useState(''), [cool, setCool] = useState(0), [busy, setBusy] = useState(false);
  useEffect(() => { if (cool > 0) { const i = setTimeout(() => setCool(cool - 1), 1000); return () => clearTimeout(i); } }, [cool]);
  if (token) return <Navigate to="/" replace />;
  const fail = e => { const p = parseError(e); setErrs(p.fields); setMsg(p.message); };
  const fmt = v => v.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ');
  const send = async () => {
    setErrs({}); setMsg('');
    try { const r = await api.post('/auth/send-otp', { method: METHOD, identifier: id }); setCool(30); setMsg(r.data.devOtp ? `Demo mode: your OTP is ${r.data.devOtp}` : 'OTP sent'); } catch (e) { fail(e); }
  };
  const submit = async e => {
    e.preventDefault(); setErrs({}); setMsg(''); setBusy(true);
    try { const r = await api.post('/auth/login', { method: METHOD, identifier: id, otp }); login(r.data.token, r.data.user); nav('/'); } catch (e) { fail(e); }
    setBusy(false);
  };
  return (<div className="login card"><div className="brand center"><Logo size={52} /><div><h1>Tourist Safety</h1><p>Government of India</p></div></div>
    <h2>{t('signIn')}</h2><p className="muted">Sign in with your Aadhaar number.</p>
    <form onSubmit={submit} noValidate>
      <label>Aadhaar Number<input className={'input' + (errs.identifier ? ' bad' : '')} value={id} onChange={e => setId(fmt(e.target.value))} placeholder="XXXX XXXX XXXX" inputMode="numeric" /></label>
      {errs.identifier && <small className="err">{errs.identifier}</small>}
      <label>One-Time Password (OTP)<div className="row"><input className={'input' + (errs.otp ? ' bad' : '')} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="XXXXXX" inputMode="numeric" />
        <button type="button" className="btn ghost" onClick={send} disabled={cool > 0}>{cool > 0 ? `${cool}s` : t('sendOtp')}</button></div></label>
      {errs.otp && <small className="err">{errs.otp}</small>}
      {msg && <p className={Object.keys(errs).length || /invalid|expired|many|error/i.test(msg) ? 'err' : 'ok'} role="status">{msg}</p>}
      <button className="btn green block" disabled={busy}>{busy ? '...' : t('login')}</button></form></div>);
}