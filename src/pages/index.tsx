import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';
import Showcase from '../components/showcase';
import styles from './index.module.css';

const folders = `Audiobooks
|-- Terry Pratchett
|   \`-- Good Omens
|       |-- 01.mp3
|       \`-- 02.mp3
\`-- Dan Brown
    \`-- Robert Langdon
        |-- 01 - Angels and Demons
        |   \`-- Angels and Demons.m4b
        \`-- 02 - The Da Vinci Code
            \`-- The Da Vinci Code.m4b`;

const features = [
  {
    title: 'Pick up where you stopped',
    text: 'Dewey remembers your place in every book, so you can start on the computer and continue on your phone.',
    link: { to: '/docs/android/', label: 'Android app' },
  },
  {
    title: 'Share with family and friends',
    text: 'Everyone gets their own account. You decide which libraries they can listen to and which ones they can edit using fine-grained access control.',
    link: { to: '/docs/users/', label: 'Users and access' },
  },
  {
    title: 'Script it',
    text: 'Everything you can do in the app can also be done from the command line and through the REST API allowing you to automate everything using scripts or AI agents.',
    link: { to: '/docs/cli/', label: 'Command line client' },
  },
];

const description =
  'Dewey Audiobooks is a free, self-hosted audiobook server. Run it with Docker, listen to your own audiobooks in the browser and share them with your family.';

function StructuredData(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const site = { name: siteConfig.title, alternateName: 'Dewey', url: siteConfig.url };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', ...site },
      {
        '@type': 'SoftwareApplication',
        ...site,
        description,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Docker, Android',
        image: useBaseUrl('/img/social-card.jpg', { absolute: true }),
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      },
    ],
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Self-hosted audiobook server"
      description={description}
    >
      <Head>
        <meta property="og:description" content="Dewey Audiobooks is a free, self-hosted audiobook server." />
      </Head>
      <StructuredData />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div>
            <h1>Your audiobooks on all your devices</h1>
            <p>
              Dewey organizes your audiobook collection on your own server and streams it to your devices while automatically discovering
              covers, descriptions and other metadata.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/docs/install/docker/">
                Install Dewey
              </Link>
              <Link className={styles.secondary} to="/docs/">
                Read the docs
              </Link>
            </div>
          </div>
          <img src={useBaseUrl('/img/logo.svg')} alt="" width={810} height={574} />
        </header>

        <Showcase />

        <section className={styles.folders}>
          <div>
            <h2>From folders to a library</h2>
            <p>
              Dewey reads the tags and folder names of your files to work out the book, the author and the series. The
              rest comes from Audible or AudiobookDB, if you prefer that to your local metadata.
            </p>
            <Link to="/docs/library/organize/">How to organize your files</Link>
          </div>
          <pre tabIndex={0} aria-label="Example folder structure">
            {folders}
          </pre>
        </section>

        <section className={styles.features}>
          {features.map(({ title, text, link }) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
              <Link to={link.to}>{link.label}</Link>
            </div>
          ))}
        </section>
      </main>
    </Layout>
  );
}
