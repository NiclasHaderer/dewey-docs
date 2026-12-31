import type * as PrismNamespace from 'prismjs';
import includeLanguages from '@theme-original/prism-include-languages';

export default function prismIncludeLanguages(Prism: typeof PrismNamespace): void {
  includeLanguages(Prism);
  Prism.languages.insertBefore('bash', 'function', {
    'dewey-command': { pattern: /(^\s*)dewey(?: [a-z][a-z-]*)*/m, lookbehind: true, alias: 'function' },
    placeholder: { pattern: /<[a-z][a-z-]*>/, greedy: true },
  });
}
