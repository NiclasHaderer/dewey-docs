import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Content from '@theme-original/DocItem/Content';
import type { Props } from '@theme/DocItem/Content';
import type { ReactNode } from 'react';

/** Tells the search index whether a page is a guide or part of the REST API reference. */
export default function DocItemContent(props: Props): ReactNode {
  const { metadata } = useDoc();
  return (
    <>
      <span hidden data-pagefind-filter={`kind:${metadata.id.startsWith('api/') ? 'api' : 'guide'}`} />
      <Content {...props} />
    </>
  );
}
