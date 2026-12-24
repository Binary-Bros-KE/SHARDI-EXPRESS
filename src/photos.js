// Photo slots. Put an image in src/photos named after the slot's data-id
// (src/photos/intro-agent.jpg) and it replaces the illustration. See PHOTOS.md.
import {$, $$} from './lib.js';
import {scene} from './scenes.js';

const files = import.meta.glob('./photos/*.{jpg,jpeg,png,webp}', {eager: true, query: '?url', import: 'default'});
const PHOTOS = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop().replace(/\.\w+$/, ''), url]));

export function fillPhotos() {
  $$('.ph').forEach((f, n) => {
    const [kind, ratio, people, caption] = f.dataset.p.split('|');
    const src = PHOTOS[f.dataset.id];
    if (src) {
      const img = new Image();
      img.alt = caption;
      img.decoding = 'async';
      if (n > 1) img.loading = 'lazy';
      img.src = src;
      f.replaceChildren(img);
      return;
    }
    const [a, b] = ratio.split(':');
    f.innerHTML = scene(kind, 500 * a / b, people ? people.split(',') : [], n + 1) + `<figcaption>Photo ${ratio}. ${caption}</figcaption>`;
  });
}
