/**
 * KlimaKompass München — App Entry Point
 */

import { Quiz }                              from './quiz.js?v=15';
import { MapHandler }                        from './map-handler.js?v=31';
import { setLang, getLang, initLang, t }     from './i18n.js?v=19';

/* ── DOM refs ──────────────────────────────────────────── */
const appShell      = document.getElementById('app-shell');
const detailPanel   = document.getElementById('point-detail');
const btnMapToggle  = document.getElementById('btn-map-toggle');
const btnCloseMap   = document.getElementById('btn-close-map');
const mapPeekBtn    = document.getElementById('map-peek-btn');
const mapFilterBtns = document.querySelectorAll('.map-filter-btn');

// Layer toggle buttons
const btnToggleWater     = document.getElementById('toggle-water');
const btnToggleDistricts = document.getElementById('toggle-districts');
const btnToggleTemp      = document.getElementById('toggle-temp');
const btnNearest         = document.getElementById('btn-nearest');
const btnToggleMvg       = document.getElementById('toggle-mvg');
const btnToggleBus       = document.getElementById('toggle-bus');
const btnToggleSbahn     = document.getElementById('toggle-sbahn');
const btnToggleHitze     = document.getElementById('toggle-hitze');
const tempTimeButtons    = document.querySelectorAll('.temp-time-btn');
const tempControls       = document.getElementById('temp-controls');
const tempOpacitySlider  = document.getElementById('temp-opacity');

/* ── Map handler ───────────────────────────────────────── */
const mapHandler = new MapHandler('map', detailPanel);
window.__mapHandler = mapHandler;

// Render visited carousel from localStorage on page load (no map init needed)
mapHandler.renderVisitedCarousel();
document.addEventListener('langchange', () => mapHandler.renderVisitedCarousel());

let mapOpen   = false;
let mapInited = false;

// Expose for visited-carousel card buttons
window.__openMap = () => { if (!mapOpen) openMap(); };

/* ── Map open / close ──────────────────────────────────── */

async function openMap() {
  if (!mapInited) {
    mapInited = true;
    await mapHandler.init();
  }
  mapOpen = true;
  appShell.classList.add('map-open');
  if (btnMapToggle) btnMapToggle.innerHTML = t('nav.map.close');
  setTimeout(() => mapHandler.invalidateSize(), 380);
}

function closeMap() {
  mapOpen = false;
  appShell.classList.remove('map-open');
  if (btnMapToggle) btnMapToggle.innerHTML = t('nav.map.open');
}

btnMapToggle?.addEventListener('click', () => mapOpen ? closeMap() : openMap());
mapPeekBtn?.addEventListener('click', openMap);
btnCloseMap?.addEventListener('click', closeMap);

/* ── Category filter buttons ───────────────────────────── */

mapFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    mapFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.category;
    cat === 'all' ? mapHandler.showAll() : mapHandler.showCategory(cat);
  });
});

/* ── Layer toggles ─────────────────────────────────────── */

btnToggleWater?.addEventListener('click', () => {
  const active = btnToggleWater.classList.toggle('layer-active');
  mapHandler.toggleWater(active);
});

btnToggleDistricts?.addEventListener('click', () => {
  const active = btnToggleDistricts.classList.toggle('layer-active');
  mapHandler.toggleDistricts(active);
});

btnToggleTemp?.addEventListener('click', () => {
  const active = btnToggleTemp.classList.toggle('layer-active');
  mapHandler.toggleTemp(active, mapHandler.currentTempTime);
  tempControls?.classList.toggle('hidden', !active);
});

tempTimeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tempTimeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mapHandler.setTempTime(btn.dataset.time);
  });
});

tempOpacitySlider?.addEventListener('input', () => {
  mapHandler.setTempOpacity(parseFloat(tempOpacitySlider.value));
});

let nearestActive = false;
btnNearest?.addEventListener('click', () => {
  if (!mapInited) return;
  if (nearestActive) {
    nearestActive = false;
    btnNearest.classList.remove('active');
    btnNearest.setAttribute('data-i18n', 'map.nearest');
    btnNearest.textContent = t('map.nearest');
    mapHandler.clearNearest();
    return;
  }
  if (!navigator.geolocation) {
    alert(t('map.nearest.error'));
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      nearestActive = true;
      btnNearest.classList.add('active');
      btnNearest.setAttribute('data-i18n', 'map.nearest.clear');
      btnNearest.textContent = t('map.nearest.clear');
      mapHandler.showNearest(pos.coords.latitude, pos.coords.longitude);
    },
    () => alert(t('map.nearest.error')),
    { timeout: 8000 }
  );
});

btnToggleMvg?.addEventListener('click', () => {
  const active = btnToggleMvg.classList.toggle('layer-active');
  mapHandler.toggleMvg(active);
});

btnToggleBus?.addEventListener('click', () => {
  const active = btnToggleBus.classList.toggle('layer-active');
  mapHandler.toggleBus(active);
});

btnToggleSbahn?.addEventListener('click', () => {
  const active = btnToggleSbahn.classList.toggle('layer-active');
  mapHandler.toggleSbahn(active);
});

btnToggleHitze?.addEventListener('click', () => {
  const active = btnToggleHitze.classList.toggle('layer-active');
  mapHandler.toggleHitzrouten(active);
});

/* ── Category cards on homepage ────────────────────────── */

document.querySelectorAll('[data-open-category]').forEach(card => {
  card.addEventListener('click', async () => {
    const cat = card.dataset.openCategory;
    await openMap();
    mapFilterBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.category === cat) btn.classList.add('active');
    });
    mapHandler.showCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* ── Quiz ──────────────────────────────────────────────── */

const quiz = new Quiz(document.getElementById('quiz-container'), async (winningCategory) => {
  await openMap();
  mapFilterBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === winningCategory) btn.classList.add('active');
  });
  mapHandler.showCategory(winningCategory);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Hero scroll button ─────────────────────────────────── */
document.getElementById('btn-start-quiz')?.addEventListener('click', () => {
  document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('btn-hero-map')?.addEventListener('click', openMap);

document.getElementById('btn-hero-saved')?.addEventListener('click', () => {
  const section  = document.getElementById('visited-section');
  const carousel = document.getElementById('visited-carousel');
  if (!section) return;
  if (section.classList.contains('hidden')) {
    if (carousel) carousel.innerHTML = `<p class="visited-empty">${t('visited.empty')}</p>`;
    section.classList.remove('hidden');
  }
  section.scrollIntoView({ behavior: 'smooth' });
});

/* ── Language toggle ────────────────────────────────────── */

const langToggle = document.getElementById('lang-toggle');
const langFlag   = document.getElementById('lang-flag');
const langCode   = document.getElementById('lang-code');

const LANG_META = {
  de: { next: 'en', flag: '🇬🇧', code: 'EN' },
  en: { next: 'de', flag: '🇩🇪', code: 'DE' },
};

function updateLangToggle() {
  const meta = LANG_META[getLang()];
  if (langFlag) langFlag.textContent = meta.flag;
  if (langCode) langCode.textContent = meta.code;
}

function updateMapToggleLabel() {
  if (btnMapToggle) btnMapToggle.innerHTML = mapOpen ? t('nav.map.close') : t('nav.map.open');
}

langToggle?.addEventListener('click', () => {
  const next = LANG_META[getLang()].next;
  setLang(next);
  updateLangToggle();
  updateMapToggleLabel();
  const peekLabel = document.querySelector('#map-peek-btn span:last-child');
  if (peekLabel) peekLabel.innerHTML = t('map.peek');
});

updateLangToggle();

// Apply translations on first load
initLang();
