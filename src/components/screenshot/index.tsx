import type { ReactNode } from 'react';
import { Lightbox, type LightboxImage, LightboxThumbnail } from '../lightbox';
import styles from './styles.module.css';

/** A screenshot in a docs page that opens in a viewer. */
export default function Screenshot(props: Omit<LightboxImage, 'id'>): ReactNode {
  const image = { ...props, id: props.sources.light };
  return (
    <Lightbox images={[image]}>
      <LightboxThumbnail image={image} className={styles.screenshot} />
    </Lightbox>
  );
}
