import { useEvent, useWindowSize } from '@docusaurus/theme-common';
import { CommandIcon, SearchIcon, XIcon } from 'lucide-react';
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useOverlay } from '../../utils/use-overlay';
import { SearchBox } from './search-box';
import styles from './styles.module.css';

function useSearchHotkey(size: 'desktop' | 'mobile', onPress: () => void) {
  const windowSize = useWindowSize();
  const handlePress = useEvent(onPress);
  useEffect(() => {
    if (windowSize !== size) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      handlePress();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handlePress, size, windowSize]);
}

const subscribeToNothing = () => () => {};

const useIsApple = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );

function DesktopSearch(): ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const isApple = useIsApple();

  useSearchHotkey('desktop', () => {
    input.current?.focus();
    input.current?.select();
    // The field can't get the focus while a screenshot is open.
    setIsOpen(document.activeElement === input.current);
  });

  return (
    <div
      className={`search ${styles.desktop}`}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={({ key }) => {
        if (key === 'Escape') setIsOpen(false);
      }}
    >
      <SearchBox
        inputRef={input}
        isOpen={isOpen}
        onOpen={() => setIsOpen(true)}
        onSelect={() => setIsOpen(false)}
        hint={
          <span className={styles.keys} aria-hidden>
            <kbd>{isApple ? <CommandIcon /> : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </span>
        }
      />
    </div>
  );
}

function MobileSearch(): ReactNode {
  const dialog = useRef<HTMLDialogElement>(null);
  const { value, open, close } = useOverlay('search');
  const isOpen = value !== '';

  // A layout effect, because iOS only shows the keyboard if the field gets the focus while the tap is still handled.
  useLayoutEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  useSearchHotkey('mobile', () => open('open'));

  return (
    <div className={`search ${styles.mobile}`}>
      <button type="button" className={styles.iconButton} aria-label="Search" onClick={() => open('open')}>
        <SearchIcon />
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Search"
        onClose={() => {
          if (isOpen) close();
        }}
      >
        <SearchBox
          isOpen={isOpen}
          placeholder={<p className={styles.message}>Search the guides and the REST API.</p>}
          action={
            <form method="dialog">
              <button className={styles.iconButton} aria-label="Close search">
                <XIcon />
              </button>
            </form>
          }
        />
      </dialog>
    </div>
  );
}

export default function Search(): ReactNode {
  // The stylesheet hides the field or the button.
  return (
    <>
      <DesktopSearch />
      <MobileSearch />
    </>
  );
}
