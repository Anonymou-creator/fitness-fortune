import { useEffect, useState, useCallback } from 'react';
import type { AsyncStatus } from '../types';

interface UseAsyncResult<T> {
  data: T | undefined;
  status: AsyncStatus;
  error: string | null;
  retry: () => void;
}

/**
 * Runs an async fetcher (typically a services/mockApi.ts call) and exposes
 * loading / success / error state so every data-driven component can render
 * a consistent LoadingState / ErrorState / EmptyState without duplicating
 * try/catch logic.
 */
export function useAsync<T>(fetcher: () => Promise<T>, deps: unknown[] = []): UseAsyncResult<T> {
  const [data, setData] = useState<T | undefined>(undefined);
  const [status, setStatus] = useState<AsyncStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const run = useCallback(() => {
    let cancelled = false;
    setStatus('loading');
    setError(null);
    fetcher()
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setStatus('success');
      })
      .catch(() => {
        if (cancelled) return;
        setError('Something went wrong while loading this content.');
        setStatus('error');
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  useEffect(() => run(), [run]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { data, status, error, retry };
}
