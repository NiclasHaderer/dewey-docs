import SearchBar from '@theme-original/SearchBar';
import { CommandIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function SearchBarWithHotkeys() {
  const container = useRef<HTMLDivElement>(null);
  const [isApple, setIsApple] = useState(true);

  useEffect(() => setIsApple(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const cancel = document.querySelector<HTMLButtonElement>('.aa-DetachedCancelButton');
      const isHotkey = event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey);
      if (!isHotkey && !(event.key === 'Escape' && cancel)) return;

      event.preventDefault();
      event.stopPropagation();
      if (cancel) {
        cancel.click();
      } else {
        container.current?.querySelector<HTMLButtonElement>('.aa-DetachedSearchButton')?.click();
        document.querySelector<HTMLInputElement>('.aa-Input')?.select();
      }
    };
    // Without results, the search input's own Escape handler clears the text but keeps the popup open. Capturing the
    // event runs this one first.
    window.addEventListener('keydown', handleKey, { capture: true });
    return () => window.removeEventListener('keydown', handleKey, { capture: true });
  }, []);

  return (
    <div className="search" ref={container}>
      <SearchBar />
      <span className="search__keys" aria-hidden>
        <kbd>{isApple ? <CommandIcon /> : 'Ctrl'}</kbd>
        <kbd>K</kbd>
      </span>
    </div>
  );
}
