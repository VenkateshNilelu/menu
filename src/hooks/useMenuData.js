import { useEffect, useState } from 'react';
import { HAS_GOOGLE_SHEET } from '../services/menuService';

export function useMenuResource(initialData, asyncGetter) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(HAS_GOOGLE_SHEET);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!HAS_GOOGLE_SHEET) return;
    let active = true;
    setLoading(true);
    asyncGetter()
      .then((res) => {
        if (active) {
          setData(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [asyncGetter]);

  return { data, loading, error };
}
