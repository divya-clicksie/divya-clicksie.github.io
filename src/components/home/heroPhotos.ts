import { getImage } from 'astro:assets';
import nightShift from './assets/hero/night-shift.webp';
import wallpaper from './assets/hero/wallpaper.webp?url';
import bottle from './assets/hero/morning-bottle.webp?url';
import play from './assets/hero/morning-play.webp?url';
import bassinet from './assets/hero/bassinet.webp?url';
import nap from './assets/hero/nap.webp?url';

// The handset is at most 20.5rem wide. Above 2x, keep the full original WebP.
// Share the selection rules with the preload to avoid fetching both files.
const variants = await Promise.all([336, 528, 672].map(async width => {
  const { src } = await getImage({ src: nightShift, width, format: 'avif', quality: 74 });
  return `${src} ${width}w`;
}));
export const nightShiftSource = {
  type: 'image/avif',
  media: '(max-resolution: 2dppx)',
  srcset: variants.join(', '),
  sizes: '(min-width: 60rem) clamp(14.2rem, 47svh - 7rem, 20.75rem), clamp(9.1rem, 43svh - 4.25rem, 20.75rem)',
};

export const heroPhotos = {
  nightShift: nightShift.src, wallpaper, bottle, play, bassinet,
  napBackground: `url("${nap}") center 22% / cover`,
};
