import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Content from '@theme-original/DocItem/Content';
import type { Props } from '@theme/DocItem/Content';
import type { ReactNode } from 'react';

/** Tells the search index what kind of page this is, its description and which other words should find it. */
export default function DocItemContent(props: Props): ReactNode {
  const { metadata, frontMatter } = useDoc();
  return (
    <>
      <span
        hidden
        data-pagefind-filter={`kind:${metadata.id.startsWith('api/') ? 'api' : 'guide'}`}
        data-pagefind-meta="description[data-description]"
        data-description={metadata.description}
        data-pagefind-index-attrs="data-keywords"
        data-keywords={frontMatter.keywords?.join(' ')}
      />
      <Content {...props} />
    </>
  );
}
