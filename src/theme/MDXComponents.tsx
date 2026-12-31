import MDXComponents from '@theme-original/MDXComponents';
import type { ComponentProps } from 'react';
import Screenshot from '../components/screenshot';

export default {
  ...MDXComponents,
  ThemedImage: Screenshot,
  // Pagefind joins the text of neighbouring cells, so without the space it would index `DEWEY_TLSfalse` as one word.
  th: ({ children, ...props }: ComponentProps<'th'>) => <th {...props}>{children} </th>,
  td: ({ children, ...props }: ComponentProps<'td'>) => <td {...props}>{children} </td>,
};
