import type { ReactNode } from 'react';
import { Lightbox, type LightboxImage, LightboxThumbnail } from '../lightbox';
import styles from './styles.module.css';

const sizes = {
  desktop: { width: 2880, height: 1800 },
  mobile: { width: 585, height: 1266 },
};

const screenshot = (name: string, device: keyof typeof sizes, alt: string): LightboxImage => {
  const id = `${name}-${device}`;
  return { id, alt, sources: { light: `/img/${id}-light.webp`, dark: `/img/${id}-dark.webp` }, ...sizes[device] };
};

const showcases = [
  {
    desktop: screenshot(
      'home',
      'desktop',
      'The home page of Dewey with rows of book covers for continue listening, next in series and recently added',
    ),
    mobile: screenshot('home', 'mobile', 'The same home page on a phone'),
  },
  {
    desktop: screenshot(
      'player',
      'desktop',
      'The full-screen player of Dewey with the cover and playback controls on the left and the chapters on the right',
    ),
    mobile: screenshot(
      'player',
      'mobile',
      'The player on a phone, with the cover, the chapter and the playback controls',
    ),
  },
];

const images = showcases.flatMap(({ desktop, mobile }) => [desktop, mobile]);

export default function Showcase(): ReactNode {
  return (
    <Lightbox images={images}>
      {showcases.map(({ desktop, mobile }) => (
        <div key={desktop.id} className={styles.showcase}>
          <LightboxThumbnail image={desktop} className={styles.desktop} />
          <LightboxThumbnail image={mobile} className={styles.mobile} />
        </div>
      ))}
    </Lightbox>
  );
}
