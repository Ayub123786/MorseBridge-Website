import { useState, useEffect, useRef } from 'react';
import { API_BASE } from '../config/api';

const DEFAULT_TTL_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 6000;

function readCached(key, ttlMs) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data) || parsed.data.length === 0) return null;
    return {
      data: parsed.data,
      fresh: Date.now() - (parsed.ts || 0) < ttlMs,
    };
  } catch {
    return null;
  }
}

function writeCached(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

/**
 * Loads an API array endpoint with instant fallback/cached initial state,
 * 5-minute session caching, and a 6-second timeout so cold backend starts
 * never block rendering.
 */
export function useCachedFeed(cacheKey, endpoint, fallbackData, transform) {
  const transformRef = useRef(transform);
  transformRef.current = transform;

  const initialCache = useRef(readCached(cacheKey, DEFAULT_TTL_MS));
  const [data, setData] = useState(() =>
    initialCache.current ? initialCache.current.data : fallbackData
  );
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialCache.current?.fresh) return;

    let isMounted = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    fetch(`${API_BASE}${endpoint}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        if (isMounted && Array.isArray(payload) && payload.length > 0) {
          const next = transformRef.current ? transformRef.current(payload) : payload;
          writeCached(cacheKey, next);
          setData(next);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        clearTimeout(timer);
      });

    return () => {
      isMounted = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [cacheKey, endpoint]);

  return { data, loading: false, error };
}
