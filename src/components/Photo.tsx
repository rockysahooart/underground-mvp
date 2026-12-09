// Photography (CC0, see docs/IMAGE_CREDITS.md). Fixed aspect ratios keep layout stable while images load.
const BASE = import.meta.env.BASE_URL;

export type PhotoKey = 'guitar-hands' | 'guitar-headstock' | 'welcome' | 'piano' | 'ukulele' | 'drums' | 'voice' | 'theory';

/** The photo that represents an instrument, matched on the offering's free-text instrument. */
export function photoFor(instrument: string): PhotoKey {
  const i = instrument.toLowerCase();
  if (i.includes('ukulele')) return 'ukulele';
  if (i.includes('guitar') || i.includes('bass')) return 'guitar-hands';
  if (i.includes('piano') || i.includes('keys')) return 'piano';
  if (i.includes('drum')) return 'drums';
  if (i.includes('voice') || i.includes('sing')) return 'voice';
  return 'theory';
}

export function Photo({ name, className, eager, alt = '' }: { name: PhotoKey; className?: string; eager?: boolean; alt?: string }) {
  return (
    <img
      className={`photo ${className ?? ''}`}
      src={`${BASE}images/${name}-960.webp`}
      srcSet={`${BASE}images/${name}-480.webp 480w, ${BASE}images/${name}-960.webp 960w`}
      sizes="(max-width: 430px) 100vw, 430px"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      width={960}
      height={640}
      style={{ height: '100%' }}
    />
  );
}
