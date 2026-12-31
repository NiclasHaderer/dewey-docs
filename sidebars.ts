import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import apiSidebar from './docs/api/sidebar';

const sidebars: SidebarsConfig = {
  docs: [
    'index',
    { type: 'category', label: 'Install', items: ['install/docker', 'install/unraid'] },
    'configuration',
    { type: 'category', label: 'Library organization', items: ['library/organize', 'library/metadata', 'library/maintenance'] },
    'users',
    'backup',
    'security',
    'android',
    'cli',
    'ai-agents',
    'troubleshooting',
    'roadmap',
    'about',
    { type: 'category', label: 'REST API Reference', items: apiSidebar },
  ],
};

export default sidebars;
