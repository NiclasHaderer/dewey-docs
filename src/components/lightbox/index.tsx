import { useColorMode, useEvent } from '@docusaurus/theme-common';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import { Maximize2Icon } from 'lucide-react';
import PhotoSwipe from 'photoswipe';
import 'photoswipe/style.css';
import { createContext, type ReactNode, useContext, useEffect, useRef } from 'react';
import { useOverlay } from '../../utils/use-overlay';
import styles from './styles.module.css';

export interface LightboxImage {
  /** Ends up in the address while the image is open, so it has to be unique on the page. */
  id: string;
  alt: string;
  sources: { light: string; dark: string };
  /** In pixels of the file. */
  width: number;
  height: number;
}

interface LightboxContext {
  open: (id: string) => void;
  buttons: Map<string, HTMLButtonElement>;
}

const Context = createContext<LightboxContext | null>(null);

/** Opens the thumbnails inside of it in a viewer that swipes through all of the images. */
export function Lightbox({ images, children }: { images: LightboxImage[]; children: ReactNode }): ReactNode {
  const { withBaseUrl } = useBaseUrlUtils();
  const { colorMode } = useColorMode();
  const { value: openId, open, close } = useOverlay('screenshot');
  const dialog = useRef<HTMLDialogElement>(null);
  const latestViewer = useRef<PhotoSwipe>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>()).current;
  const index = images.findIndex(({ id }) => id === openId);

  const getSlides = useEvent(() =>
    images.map(({ id, alt, sources, width, height }) => {
      const src = withBaseUrl(sources[colorMode]);
      return { src, msrc: src, alt, width, height, element: buttons.get(id) };
    }),
  );

  useEffect(() => {
    if (index === -1 || !dialog.current) return;

    dialog.current.showModal();
    const viewer = new PhotoSwipe({
      dataSource: getSlides(),
      index,
      appendToEl: dialog.current,
      bgOpacity: 0.85,
      // The dialog does both.
      escKey: false,
      returnFocus: false,
    });
    latestViewer.current = viewer;
    viewer.on('close', close);
    viewer.on('destroy', () => {
      // Going forward again can open the next viewer while this one is still fading out.
      if (latestViewer.current === viewer) dialog.current?.close();
    });
    viewer.init();

    return () => {
      viewer.off('close', close);
      // PhotoSwipe ignores close() while it is still opening.
      if (viewer.opener.isOpen) viewer.close();
      else viewer.on('openingAnimationEnd', () => viewer.close());
    };
  }, [index, getSlides, close]);

  return (
    <Context.Provider value={{ open, buttons }}>
      {children}
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Screenshots"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      />
    </Context.Provider>
  );
}

export function LightboxThumbnail({ image, className }: { image: LightboxImage; className: string }): ReactNode {
  const { withBaseUrl } = useBaseUrlUtils();
  const lightbox = useContext(Context);
  if (!lightbox) throw new Error('Put LightboxThumbnail into a Lightbox');
  const { id, alt, sources, width, height } = image;

  return (
    <button
      ref={(button) => {
        if (button) lightbox.buttons.set(id, button);
        else lightbox.buttons.delete(id);
      }}
      type="button"
      aria-label={`Enlarge image: ${alt}`}
      className={`${styles.thumbnail} ${className}`}
      onClick={() => lightbox.open(id)}
    >
      <ThemedImage
        alt={alt}
        sources={{ light: withBaseUrl(sources.light), dark: withBaseUrl(sources.dark) }}
        loading="lazy"
        width={width}
        height={height}
      />
      <span className={styles.badge}>
        <Maximize2Icon />
      </span>
    </button>
  );
}
