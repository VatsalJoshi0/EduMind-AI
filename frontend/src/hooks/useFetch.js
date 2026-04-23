import { useEffect, useState } from "react";

/**
 * useFetch — generic data-fetching hook with loading/error state.
 *
 * @param {string}  url      - The endpoint to fetch (relative when using the Vite proxy)
 * @param {object}  options  - Optional fetch options (method, headers, body …)
 * @returns {{ data, loading, error }}
 *
 * @example
 *   const { data, loading, error } = useFetch("/api/analytics");
 */
export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return { data, loading, error };
}
