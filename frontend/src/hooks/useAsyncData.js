import { useEffect, useState } from "react";
import { isAbortError } from "../api/client.js";

/**
 * Run an async loader and track its lifecycle.
 *
 * The loader receives an AbortSignal and must pass it through to the request.
 * When the loader changes or the component unmounts, the previous request is
 * aborted — without that, a slow earlier response can land after a newer one
 * and overwrite it. That race is real even though JavaScript is single
 * threaded: the thread is not shared, but the timeline is.
 *
 * Callers must give `loadData` a stable identity with useCallback, since it
 * is the only dependency. That keeps the dependency list a literal here,
 * which is what the rules of hooks require.
 *
 * @param {(signal: AbortSignal) => Promise<unknown>} loadData
 * @returns {{ data: unknown, error: Error | null, isLoading: boolean }}
 */
export function useAsyncData(loadData) {
  const [state, setState] = useState({
    data: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null, isLoading: true });

    loadData(controller.signal)
      .then((data) => {
        setState({ data, error: null, isLoading: false });
      })
      .catch((error) => {
        // An abort means this request was superseded or the component went
        // away. That is expected, not a failure to report.
        if (isAbortError(error)) return;
        setState({ data: null, error, isLoading: false });
      });

    return () => controller.abort();
  }, [loadData]);

  return state;
}
