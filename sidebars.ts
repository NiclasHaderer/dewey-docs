import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import apiSidebar from './docs/api/sidebar';

const sidebars: SidebarsConfig = {
  docs: ['index', { type: 'category', label: 'REST API Reference', items: apiSidebar }],
};

export default sidebars;
