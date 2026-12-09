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

/**
 * One photo, sized for where it sits. `sizes` tells the browser which file to fetch: thumbnails get the 480 px file.
 * If a file fails to load, the image hides and the neutral fill underneath stays, so the layout never breaks.
 */
export function Photo({ name, className, eager, alt = '', sizes = '(max-width: 430px) 100vw, 430px' }: { name: PhotoKey; className?: string; eager?: boolean; alt?: string; sizes?: string }) {
  return (
    <img
      className={`photo ${className ?? ''}`}
      src={`${BASE}images/${name}-960.webp`}
      srcSet={`${BASE}images/${name}-480.webp 480w, ${BASE}images/${name}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      {...(eager ? { fetchpriority: 'high' } : {})}
      decoding="async"
      width={960}
      height={640}
      style={{ height: '100%' }}
      onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
    />
  );
}

/** A small square course or instrument thumbnail for rows. */
export function Thumb({ name }: { name: PhotoKey }) {
  return (
    <span className="thumb" aria-hidden="true">
      <Photo name={name} sizes="64px" />
    </span>
  );
}
