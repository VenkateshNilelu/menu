import { useEffect, useRef, useState } from 'react';
import { HAS_GOOGLE_SHEET } from '../services/menuService';

const POLL_INTERVAL_MS = 15000;

export function useMenuResource(initialData, asyncGetter) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(HAS_GOOGLE_SHEET);
  const [error, setError] = useState(null);
  const snapshotRef = useRef('');

  useEffect(() => {
    if (!HAS_GOOGLE_SHEET) return;
    let active = true;

    const load = (isInitial) => {
      if (isInitial) setLoading(true);
      asyncGetter()
        .then((res) => {
          if (!active) return;
          const nextSnap = JSON.stringify(res);
          if (nextSnap !== snapshotRef.current) {
            snapshotRef.current = nextSnap;
            setData(res);
          }
          setError(null);
        })
        .catch((err) => {
          if (active) setError(err);
        })
        .finally(() => {
          if (active && isInitial) setLoading(false);
        });
    };

    load(true);

    const onFocusOrVisible = () => {
      if (!document.hidden) load(false);
    };

    const timer = setInterval(() => {
      if (!document.hidden) load(false);
    }, POLL_INTERVAL_MS);

    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
    };
  }, [asyncGetter]);

  return { data, loading, error };
}
