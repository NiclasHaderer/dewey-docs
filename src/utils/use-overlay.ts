import { useHistory } from '@docusaurus/router';
import { useQueryString } from '@docusaurus/theme-common';
import { useCallback, useLayoutEffect, useRef } from 'react';

/**
 * Keeps what is open on top of the page in the query string, so going back closes it. The value is empty while it is
 * closed.
 */
export function useOverlay(name: string) {
  const history = useHistory<{ overlay?: string } | undefined>();
  const [value] = useQueryString(name);
  const openedFrom = useRef<{ key?: string; scrollY: number }>(null);

  const open = useCallback(
    (value: string) => {
      if (history.location.state?.overlay) return;
      openedFrom.current = { key: history.location.key, scrollY: window.scrollY };
      const search = new URLSearchParams(history.location.search);
      search.set(name, value);
      history.push({ ...history.location, search: search.toString(), state: { overlay: name } });
    },
    [history, name],
  );

  const close = useCallback(() => {
    if (history.location.state?.overlay === name) {
      history.goBack();
      return;
    }
    // The page was opened with the overlay already in its address, so going back would leave the site.
    const search = new URLSearchParams(history.location.search);
    if (!search.has(name)) return;
    search.delete(name);
    history.replace({ ...history.location, search: search.toString() });
  }, [history, name]);

  // When the address has a hash, going back makes the browser scroll to its heading, away from where the user was. It
  // does that after popstate, which is when this effect runs, so the position can only be restored in the next frame.
  useLayoutEffect(() => {
    const from = openedFrom.current;
    if (value || !from || from.key !== history.location.key) return;
    const frame = requestAnimationFrame(() => window.scrollTo({ top: from.scrollY, behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [history, value]);

  return { value, open, close };
}
