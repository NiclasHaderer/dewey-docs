import useBaseUrl from '@docusaurus/useBaseUrl';
import { useEffect, useState } from 'react';

type Kind = 'guide' | 'api';

interface Page {
  url: string;
  meta: { title: string; description: string };
  content: string;
  /** Positions of the matching words in `content`. */
  locations: number[];
  sub_results: { title: string; url: string; excerpt: string }[];
}

interface Pagefind {
  search(query: string, options: { filters: { kind: Kind } }): Promise<{ results: { data(): Promise<Page> }[] }>;
}

export interface Hit {
  type: 'page' | 'section' | 'api';
  url: string;
  title: string;
  description?: string;
  /** HTML with the matching words marked. */
  excerpt?: string;
}

export interface SearchState {
  /** What the hits belong to. They stay until the ones of a newer query are there. */
  query: string;
  guides: Hit[];
  api: Hit[];
  failed?: boolean;
}

const debounceMs = 100;
const maxGuides = 5;
const maxSectionsPerGuide = 2;
const maxApiPages = 5;

/**
 * Pagefind falls back to words that the query only starts with, so "deploy" finds every page with the language code "de".
 * Three letters are enough to rule these out and still find "hosted" for "hosting".
 */
function isRealMatch(query: string, { content, locations }: Page): boolean {
  const words = content.toLowerCase().split(/\s+/);
  const stems = query.toLowerCase().split(/\s+/).map((word) => word.slice(0, 3));
  return locations.some((location) => stems.some((stem) => words[location]?.includes(stem)));
}

async function search(pagefindUrl: string, query: string): Promise<SearchState> {
  const pagefind: Pagefind = await import(/* webpackIgnore: true */ pagefindUrl);
  // Two searches, because there are so many API pages that they would push the guides out of a shared list.
  const pagesOf = async (kind: Kind, max: number) => {
    const { results } = await pagefind.search(query, { filters: { kind } });
    const pages = await Promise.all(results.slice(0, max).map((result) => result.data()));
    return pages.filter((page) => isRealMatch(query, page));
  };
  const [guides, api] = await Promise.all([pagesOf('guide', maxGuides), pagesOf('api', maxApiPages)]);
  return {
    query,
    guides: guides.flatMap(({ meta, sub_results }) =>
      sub_results
        .slice(0, maxSectionsPerGuide)
        .map(({ title, url, excerpt }): Hit =>
          title === meta.title
            ? { type: 'page', url, title, description: meta.description }
            : { type: 'section', url, title: `${meta.title} / ${title}`, excerpt },
        ),
    ),
    // Every API page has the same sections, so a hit is always the whole page.
    api: api.map(({ url, meta }) => ({ type: 'api', url, ...meta })),
  };
}

export function useSearch(query: string): SearchState | undefined {
  const pagefindUrl = useBaseUrl('/pagefind/pagefind.js');
  const [state, setState] = useState<SearchState>();

  useEffect(() => {
    if (!query) {
      setState(undefined);
      return;
    }
    let isCurrent = true;
    const timeout = setTimeout(async () => {
      const found = await search(pagefindUrl, query).catch(() => ({ query, guides: [], api: [], failed: true }));
      if (isCurrent) setState(found);
    }, debounceMs);
    return () => {
      isCurrent = false;
      clearTimeout(timeout);
    };
  }, [pagefindUrl, query]);

  return state;
}
