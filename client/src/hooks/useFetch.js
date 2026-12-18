import { useState, useEffect, useCallback } from 'react'; import api from '../services/api';
// Fetches `url` with params; re-fetches when params change or reload() is called.
export default function useFetch(url, params, skip = false) {
  const [data, setData] = useState(null); const [loading, setLoading] = useState(!skip); const [error, setError] = useState('');
  const key = JSON.stringify(params);
  const load = useCallback(() => {
    if (skip) return; setLoading(true);
    api.get(url, { params }).then(r => { setData(r.data); setError(''); }).catch(e => setError(e.response?.data?.message || 'Failed to load')).finally(() => setLoading(false));
  }, [url, key, skip]);
  useEffect(load, [load]);
  return { data, loading, error, reload: load };
}
