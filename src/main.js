import {$, $$} from './lib.js';
import {fillPhotos} from './photos.js';

const page = document.querySelector('main').id;

// menu
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#top').classList.toggle('open'));
$$('#nav a').forEach(a => {
  a.addEventListener('click', () => { $('#top').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); });
  if (a.getAttribute('href') === location.pathname) a.setAttribute('aria-current', 'page');
});

if (page === 'home') {
  const [{buildHome, startHome}, {startTracking}, {startPicker, startMap}] = await Promise.all([import('./home.js'), import('./tracking.js'), import('./map.js')]);
  buildHome();
  fillPhotos();
  startHome();
  startTracking();
  startPicker();
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  startMap(await import('three'));
} else {
  fillPhotos();
  const t = await import('./tools.js');
  ({customs: t.startDocs, freight: t.startCalc, transport: t.startLoads, contact: t.startQuote})[page]?.();
}
