import type { Config } from '@docusaurus/types';
import type { Options as DocsOptions } from '@docusaurus/plugin-content-docs';
import type { Options as SitemapOptions } from '@docusaurus/plugin-sitemap';
import type { Options as ThemeOptions } from '@docusaurus/theme-classic';
import type { UserThemeConfig } from '@docusaurus/theme-common';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs';

const github = 'https://github.com/NiclasHaderer/dewey-audiobooks';

const config: Config = {
  title: 'Dewey Audiobooks',
  tagline: 'Your own self-hosted audiobook server',
  favicon: 'img/favicon.svg',
  url: 'https://dewey-audiobooks.com',
  baseUrl: '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  future: {
    v4: true,
    // The SWC minifier removes the quotes around attributes, and without them WhatsApp and Signal can't read the tags for link previews.
    faster: { swcHtmlMinimizer: false },
    // The default only finds files by their absolute path, but the sitemap plugin asks for relative ones and would leave out every date.
    experimental_vcs: 'git-ad-hoc',
  },

  themes: [
    ['@docusaurus/theme-classic', { customCss: './src/css/custom.css' } satisfies ThemeOptions],
    'docusaurus-theme-openapi-docs',
  ],

  plugins: [
    ['@docusaurus/plugin-sitemap', { lastmod: 'date' } satisfies SitemapOptions],
    '@docusaurus/plugin-content-pages',
    [
      '@docusaurus/plugin-content-docs',
      {
        routeBasePath: 'docs',
        sidebarPath: './sidebars.ts',
        docItemComponent: '@theme/ApiItem',
      } satisfies DocsOptions,
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'default',
        config: {
          dewey: {
            specPath: 'openapi.yaml',
            outputDir: 'docs/api',
            sidebarOptions: { groupPathsBy: 'tag' },
            // Dewey only allows cross-origin requests from its Android app, so the browser would block a request from here.
            hideSendButton: true,
          } satisfies OpenApiPlugin.Options,
        },
      },
    ],
  ],

  themeConfig: {
    // WhatsApp only shows pictures below 600 KB.
    image: 'img/social-card.jpg',
    metadata: [
      { property: 'og:site_name', content: 'Dewey Audiobooks' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
    ],
    colorMode: { respectPrefersColorScheme: true },
    api: { sidebarMethodBadges: true },
    prism: {
      additionalLanguages: ['bash', 'powershell'],
      theme: {
        plain: { color: 'var(--foreground)', backgroundColor: 'var(--popover)' },
        styles: [
          { types: ['comment', 'punctuation', 'operator'], style: { color: 'var(--muted-foreground)' } },
          { types: ['string', 'char', 'attr-value'], style: { color: 'var(--code-string)' } },
          { types: ['number', 'boolean', 'constant'], style: { color: 'var(--code-number)' } },
          { types: ['keyword', 'builtin', 'function', 'tag'], style: { color: 'var(--link)' } },
          { types: ['atrule', 'property', 'attr-name'], style: { color: 'var(--code-key)' } },
          { types: ['variable', 'parameter'], style: { color: 'var(--code-variable)' } },
          { types: ['placeholder'], style: { color: 'var(--muted-foreground)', fontStyle: 'italic' } },
          { types: ['title'], style: { fontWeight: 'bold' } },
        ],
      },
    },
    languageTabs: [
      { highlight: 'bash', language: 'curl', logoClass: 'curl' },
      { highlight: 'javascript', language: 'javascript', logoClass: 'javascript' },
      { highlight: 'python', language: 'python', logoClass: 'python' },
      { highlight: 'go', language: 'go', logoClass: 'go' },
    ],
    navbar: {
      title: 'Dewey',
      logo: { alt: 'Dewey', src: 'img/logo.svg' },
      items: [
        { to: '/docs/', label: 'Docs', position: 'left' },
        { href: github, label: 'GitHub', position: 'left' },
        // Without this item the search goes after the theme switch.
        { type: 'search', position: 'right' },
      ],
    },
    footer: {
      copyright: `<a href="${github}">Source code on GitHub</a> | Built with <a href="https://docusaurus.io">Docusaurus</a>`,
    },
  } satisfies UserThemeConfig & { api: { sidebarMethodBadges: boolean }; languageTabs: Record<string, string>[] },
};

export default config;
