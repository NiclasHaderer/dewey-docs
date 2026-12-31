import Link from '@docusaurus/Link';
import { useHistory } from '@docusaurus/router';
import { BookOpenIcon, CodeXmlIcon, HashIcon, SearchIcon } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, type Ref, useEffect, useId, useRef, useState } from 'react';
import styles from './styles.module.css';
import { type Hit, type SearchState, useSearch } from './use-search';

const icons = { page: BookOpenIcon, section: HashIcon, api: CodeXmlIcon };

function messageFor({ query, guides, api, failed }: SearchState): string | undefined {
  if (failed) {
    return process.env.NODE_ENV === 'development'
      ? 'The search index only exists in a built site.'
      : 'The search could not be loaded.';
  }
  return guides.length || api.length ? undefined : `No results for ${query}`;
}

interface HitRowProps {
  hit: Hit;
  id: string;
  isSelected: boolean;
  onSelect?: () => void;
}

function HitRow({ hit: { type, url, title, description, excerpt }, id, isSelected, onSelect }: HitRowProps): ReactNode {
  const row = useRef<HTMLDivElement>(null);
  const Icon = icons[type];

  useEffect(() => {
    if (isSelected) row.current?.scrollIntoView({ block: 'nearest' });
  }, [isSelected]);

  return (
    <div ref={row} role="presentation">
      <Link
        to={url}
        id={id}
        role="option"
        aria-selected={isSelected}
        tabIndex={-1}
        className={styles.hit}
        onClick={({ metaKey, ctrlKey, shiftKey }) => {
          if (!metaKey && !ctrlKey && !shiftKey) onSelect?.();
        }}
      >
        <span className={styles.icon}>
          <Icon />
        </span>
        <span className={styles.text}>
          <span>{title}</span>
          {excerpt ? (
            // Pagefind escapes the text of the page and only adds <mark>.
            <span className={styles.excerpt} dangerouslySetInnerHTML={{ __html: excerpt }} />
          ) : (
            <span className={styles.excerpt}>{description}</span>
          )}
        </span>
      </Link>
    </div>
  );
}

interface Props {
  inputRef?: Ref<HTMLInputElement>;
  isOpen: boolean;
  /** The user wants to see the results, by focusing the field or typing in it. */
  onOpen?: () => void;
  onSelect?: () => void;
  /** Shown inside the field, after the text. */
  hint?: ReactNode;
  /** Shown next to the field. */
  action?: ReactNode;
  /** Shown in place of the results while the field is empty. */
  placeholder?: ReactNode;
}

export function SearchBox({ inputRef, isOpen, onOpen, onSelect, hint, action, placeholder }: Props): ReactNode {
  const id = useId();
  const history = useHistory();
  const [text, setText] = useState('');
  const query = text.trim();
  const state = useSearch(query);
  const [selection, setSelection] = useState<{ state: SearchState; index: number }>();
  /** Enter was pressed before the results of this query were there. The first one opens once they are. */
  const [enteredQuery, setEnteredQuery] = useState<string>();

  const hits = state ? [...state.guides, ...state.api] : [];
  const selected = selection && selection.state === state ? selection.index : -1;
  const message = state && messageFor(state);
  const isListOpen = isOpen && hits.length > 0;

  const openHit = (hit: Hit) => {
    history.push(hit.url);
    onSelect?.();
  };

  useEffect(() => {
    if (!enteredQuery || state?.query !== enteredQuery) return;
    setEnteredQuery(undefined);
    if (isListOpen) openHit(hits[0]);
  }, [state, enteredQuery]);

  const handleKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown' && !isOpen) {
      onOpen?.();
    } else if (event.key === 'Enter' && isOpen && query && state?.query !== query) {
      setEnteredQuery(query);
    } else if (!state || !isListOpen) {
      return;
    } else if (event.key === 'ArrowDown') {
      setSelection({ state, index: (selected + 1) % hits.length });
    } else if (event.key === 'ArrowUp') {
      setSelection({ state, index: selected <= 0 ? hits.length - 1 : selected - 1 });
    } else if (event.key === 'Enter') {
      openHit(hits[Math.max(selected, 0)]);
    } else {
      return;
    }
    event.preventDefault();
  };

  const group = (title: string, groupHits: Hit[], offset: number) =>
    groupHits.length > 0 && (
      <div role="group" aria-label={title}>
        <div className={styles.group} aria-hidden>
          {title}
        </div>
        {groupHits.map((hit, index) => (
          <HitRow
            key={hit.url}
            hit={hit}
            id={`${id}-${offset + index}`}
            isSelected={offset + index === selected}
            onSelect={onSelect}
          />
        ))}
      </div>
    );

  return (
    <>
      <div className={styles.bar}>
        <label className={styles.field}>
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search"
            aria-autocomplete="list"
            aria-expanded={isListOpen}
            aria-controls={isListOpen ? id : undefined}
            aria-activedescendant={isListOpen && selected >= 0 ? `${id}-${selected}` : undefined}
            placeholder="Search ..."
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            value={text}
            onFocus={onOpen}
            onClick={onOpen}
            onChange={(event) => {
              setText(event.target.value);
              setEnteredQuery(undefined);
              onOpen?.();
            }}
            onKeyDown={handleKey}
          />
          {hint}
        </label>
        {action}
      </div>
      <span className={styles.status} role="status">
        {isOpen && state && (message ?? `${hits.length} results`)}
      </span>
      {!query && placeholder}
      {isOpen && state && (
        // The field keeps the focus, so the arrow keys still work after a click between the results.
        <div className={styles.panel} onMouseDown={(event) => event.preventDefault()}>
          {message ? (
            <p className={styles.message} aria-hidden>
              {message}
            </p>
          ) : (
            <div id={id} role="listbox" aria-label="Results">
              {group('Guides', state.guides, 0)}
              {group('REST API', state.api, state.guides.length)}
            </div>
          )}
        </div>
      )}
    </>
  );
}
