import { useState, useEffect } from 'react'; import api from '../services/api'; import { useAuth } from '../hooks/useAuth.jsx'; import { useLang } from '../hooks/useLang.jsx';
import { playAlertSound } from '../utils/sound.js';
import { PlacesCard, HealthCard, ShareCard, NearbyCard, TipsCard, AlertsCard } from '../components/cards.jsx';
export default function Dashboard() {
  const { user, setUser } = useAuth(), { t } = useLang(); const [note, setNote] = useState(''), [tick, setTick] = useState(0);
  useEffect(() => { if (note) { const i = setTimeout(() => setNote(''), 4000); return () => clearTimeout(i); } }, [note]);
  const patchMe = async body => { try { setUser((await api.patch('/me', body)).data); } catch { setNote('Could not update'); } };
  const sos = () => {
    playAlertSound(); // plays immediately on click
    const send = location => api.post('/alerts', { type: 'sos', location, message: 'SOS from dashboard' })
      .then(() => { setNote('Emergency alert sent'); setTick(x => x + 1); api.get('/me').then(r => setUser(r.data)); }).catch(() => setNote('Failed to send alert'));
    navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => send({ lat: p.coords.latitude, lng: p.coords.longitude }), () => send(undefined), { timeout: 4000 }) : send();
  };
  const health = user?.health || 'Normal';
  return (<div className="dash"><section className="hero"><h2>{t('welcome')}</h2><p>{t('tagline')}</p></section>
    {note && <div className="toast" role="status">{note}</div>}
    <div className="card sos"><div><h3 className="red-t">{t('emergency')}</h3><p>Health: <b className={health === 'Normal' ? 'g' : 'red-t'}>{health}</b></p></div><button className="btn red pill" onClick={sos}>EMERGENCY ALERT</button></div>
    <div className="grid3"><PlacesCard /><HealthCard user={user} patchMe={patchMe} /><ShareCard user={user} patchMe={patchMe} notify={setNote} />
      <NearbyCard /><TipsCard /><div className="card center-c"><h3>Tourist Safety</h3><p className="muted">Powered by SUJITH.S</p></div></div>
    <AlertsCard refreshKey={tick} notify={setNote} refreshMe={() => api.get('/me').then(r => setUser(r.data))} /></div>);
}