import { useAuth } from '../hooks/useAuth.jsx'; import { useLang, LANGS } from '../hooks/useLang.jsx';
export const Logo = ({ size = 50 }) => (<svg width={size} height={size} viewBox="0 0 50 50" aria-hidden><circle cx="25" cy="25" r="23" fill="none" stroke="#f97316" strokeWidth="3" /><path d="M25 11c-5 0-9 4-9 9 0 4 2 7 5 8l-1 4h10l-1-4c3-1 5-4 5-8 0-5-4-9-9-9z" fill="#f97316" /><path d="M13 36c4 5 20 5 24 0" stroke="#f97316" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>);
export default function Header() {
  const { token, logout } = useAuth(); const { lang, change, t } = useLang();
  return (<header><div className="brand"><Logo /><div><h1>Tourist Safety</h1><p>Government of India</p></div></div>
    <div className="actions"><select className="lang" value={lang} onChange={e => change(e.target.value)} aria-label="Language">{Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      {token && <button className="btn red" onClick={logout}>{t('logout')}</button>}</div></header>);
}
