import { useState, useRef, useEffect } from 'react'; import api from '../services/api';
export default function ChatWidget() {
  const [open, setOpen] = useState(false), [text, setText] = useState(''), [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Hello! How can I assist you with your travel safety today?' }]); const end = useRef();
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs]);
  const send = async e => {
    e.preventDefault(); const m = text.trim(); if (!m || busy) return;
    setMsgs(a => [...a, { from: 'me', text: m }]); setText(''); setBusy(true);
    try { const r = await api.post('/chat', { message: m }); setMsgs(a => [...a, { from: 'bot', text: r.data.reply }]); }
    catch { setMsgs(a => [...a, { from: 'bot', text: 'Sorry, I could not reach the server.' }]); }
    setBusy(false);
  };
  return (<>{open && <div className="chat"><div className="chat-h">Safety Assistant</div>
    <div className="chat-b">{msgs.map((m, i) => <div key={i} className={'bubble ' + m.from}>{m.text}</div>)}<div ref={end} /></div>
    <form onSubmit={send}><input className="input" placeholder="Type your message..." value={text} maxLength={300} onChange={e => setText(e.target.value)} /></form></div>}
    <button className="fab" onClick={() => setOpen(!open)} aria-label="Open chat">💬</button></>);
}
