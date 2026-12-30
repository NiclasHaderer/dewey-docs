import type { Config } from '@docusaurus/types';
import type { Options as DocsOptions } from '@docusaurus/plugin-content-docs';
import type { Options as ThemeOptions } from '@docusaurus/theme-classic';
import type { UserThemeConfig } from '@docusaurus/theme-common';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs';

const config: Config = {
  title: 'Dewey Docs',
  tagline: 'Documentation for Dewey Audiobooks',
  favicon: 'img/favicon.svg',
  url: 'https://docs.dewey-audiobooks.com',
  baseUrl: '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  future: { v4: true, faster: true },
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;700&display=fallback',
  ],

  themes: [
    ['@docusaurus/theme-classic', { customCss: './src/css/custom.css' } satisfies ThemeOptions],
    'docusaurus-theme-openapi-docs',
    // Listed as a theme because the classic theme's empty SearchBar would otherwise override this one.
    ['@cmfcmf/docusaurus-search-local', { indexBlog: false }],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        routeBasePath: '/',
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
    colorMode: { respectPrefersColorScheme: true },
    api: { sidebarMethodBadges: true },
    prism: {
      additionalLanguages: ['bash'],
      theme: {
        plain: { color: 'var(--foreground)', backgroundColor: 'var(--popover)' },
        styles: [
          { types: ['comment', 'punctuation', 'operator'], style: { color: 'var(--muted-foreground)' } },
          { types: ['string', 'char', 'attr-value'], style: { color: 'var(--code-string)' } },
          { types: ['number', 'boolean', 'constant'], style: { color: 'var(--code-number)' } },
          { types: ['keyword', 'builtin', 'function', 'tag'], style: { color: 'var(--link)' } },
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
      title: 'Dewey Docs',
      logo: { alt: 'Dewey', src: 'img/logo.svg' },
      // Without this item the search goes after the theme switch.
      items: [{ type: 'search', position: 'right' }],
    },
    footer: {
      copyright: 'Built with <a href="https://docusaurus.io">Docusaurus</a>',
    },
  } satisfies UserThemeConfig & { api: { sidebarMethodBadges: boolean }; languageTabs: Record<string, string>[] },
};

export default config;
