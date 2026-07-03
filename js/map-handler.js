/**
 * KlimaKompass München — Map Handler
 *
 * Layers:
 *  1. ClimateWalk Stationen  (climatewalk_stations.geojson) — main stations, category-filtered
 *  2. Trinkwasserbrunnen     (trinkwasser.geojson)          — 106 water fountains, toggleable
 *  3. Stadtbezirke           (stadtbezirke.geojson)         — 27 district polygons, toggleable
 *  4. Temperaturkarte        (temp_morgen/mittag/abend.png) — raster overlay, time-switchable
 */

import { t, getLang } from './i18n.js?v=18';
import { getStationDetails } from './station-details.js?v=5';

// Built-in EN translations for GeoJSON typ values
const TYP_EN = {
  'natur':           'Nature',
  'aktiv':           'Active',
  'kulturell':       'Cultural',
  'wissensbasiert':  'Knowledge-Based',
  'natur, kulturell': 'Nature, Cultural',
  'natur,kulturell':  'Nature, Cultural',
};

// Returns translated station property, falls back to original GeoJSON value
function stationProp(props, field) {
  if (getLang() === 'de') return props[field] || '';
  const key = `station.${props.name}.${field}`;
  const tr = t(key);
  if (tr !== key) return tr;
  // For typ: use built-in map, normalise whitespace around commas
  if (field === 'typ' && props[field]) {
    const raw = props[field].toLowerCase().replace(/\s*,\s*/g, ', ');
    return TYP_EN[raw] || props[field];
  }
  return props[field] || '';
}

const CAT = {
  aktiv:      { color: '#1565C0', light: '#dbeafe', emoji: '🏃' },
  kulturell:  { color: '#6A1B9A', light: '#f3e8ff', emoji: '🏛️' },
  nachhaltig: { color: '#2E7D32', light: '#dcfce7', emoji: '🌱' },
};

// Primary category per station name (based on activity matrix from quiz document)
const STATION_CATEGORY = {
  // ── Existing stations ─────────────────────────────────
  'Englischer Garten':              'aktiv',
  'Nymphenburg':                    'aktiv',
  'Hauptbahnhof':                   'aktiv',
  'Pasing':                         'aktiv',
  'Fahrradstraße':                  'aktiv',
  'Marienplatz':                    'kulturell',
  'Paulaner am Nockherberg':        'kulturell',
  'Isarrenaturierung':              'nachhaltig',
  'Wasserversorgung':               'nachhaltig',
  'Botanischer Garten Nymphenburg': 'nachhaltig',
  'Alter Botanischer Garten':       'nachhaltig',
  // ── New stations ──────────────────────────────────────
  'Bergbus':                        'aktiv',
  'Deutsches Museum':               'kulturell',
  'Müllersches Volksbad':           'aktiv',
  'Viktualienmarkt':                'kulturell',
  'Tramlinie 19':                   'aktiv',
  'Milchhäusl':                     'aktiv',
  'Ökologisches Bildungszentrum':   'nachhaltig',
  'Walderlebniszentrum Grünwald':   'aktiv',
  'Flohmarkt Olympiapark':          'nachhaltig',
  'Flohmarkt Kulturstrand':         'nachhaltig',
  'Nachtflohmarkt Pineapple Park':  'nachhaltig',
  'Bahnwärter Thiel':               'nachhaltig',
  'Paläontologisches Museum':       'kulturell',
  'Museum Mensch und Natur':        'nachhaltig',
  'Kleinhesseloher See':            'aktiv',
  'Eisbachwelle':                   'aktiv',
  'Chinesischer Turm':              'kulturell',
  'Japanisches Teehaus Kanshoan':   'kulturell',
  'Monopteros':                     'kulturell',
  'myRadl':                         'aktiv',
  'Schafherdenwanderung':           'aktiv',
};

function typToCategory(typ, name) {
  if (STATION_CATEGORY[name]) return STATION_CATEGORY[name];
  if (!typ) return 'nachhaltig';
  const t = typ.toLowerCase();
  if (t.includes('aktiv'))      return 'aktiv';
  if (t.includes('kulturell'))  return 'kulturell';
  return 'nachhaltig';
}

export class MapHandler {
  constructor(mapElId, detailPanelEl) {
    this.mapElId   = mapElId;
    this.detailEl  = detailPanelEl;
    this.map       = null;

    // ClimateWalk station layers per category
    this.stationLayers = {};
    this.allStations   = [];

    // Extra layers
    this.waterLayer     = null;
    this.districtLayer  = null;
    this.routeLayer     = null;   // GPX routes (aktiv only)
    this.tempOverlays   = {};
    this.tempBounds     = {};
    this.activeTemp     = null;
    this.mvgLineLayer   = null;
    this.mvgStopLayer   = null;
    this.busLineLayer   = null;
    this.busStopLayer   = null;
    this.sbahnLayer     = null;
    this.sbahnStopLayer = null;
    this.hitzroutenLayers = { aktiv: null, kulturell: null, nachhaltig: null };
    this.userMarker        = null;
    this.nearestHighlights = [];

    // Visibility state
    this.showWater     = false;
    this.showDistricts = false;
    this.showTemp      = false;
    this.currentTempTime = 'mittag';
    this.showMvg        = false;
    this.showBus        = false;
    this.showSbahn      = false;
    this.showHitzrouten = false;

    // Navigation state
    this.currentCategory   = 'all';
    this.currentPoints     = [];
    this.currentPointIndex = 0;

    this.initialized = false;
  }

  /* ── init ─────────────────────────────────────────────── */

  async init() {
    if (this.initialized) return;
    this.initialized = true;

    this.map = L.map(this.mapElId, {
      center: [48.137, 11.576],
      zoom: 12,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(this.map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(this.map);

    const [stations, water, districts, bounds, routes, hitzrouten, mvgLines, mvgStops, busLines, busStops, sbahn, sbahnStops] = await Promise.all([
      this._fetch('data/climatewalk_stations.geojson'),
      this._fetch('data/trinkwasser.geojson'),
      this._fetch('data/stadtbezirke.geojson'),
      this._fetch('data/temp_bounds.json'),
      this._fetch('data/routes.geojson'),
      this._fetch('data/hitzerouten.geojson'),
      this._fetch('data/mvg_netz.geojson'),
      this._fetch('data/mvg_stops.geojson'),
      this._fetch('data/bus_netz.geojson'),
      this._fetch('data/bus_stops.geojson'),
      this._fetch('data/sbahn_netz.geojson'),
      this._fetch('data/sbahn_stops.geojson'),
    ]);

    this.tempBounds = bounds;
    this._buildStationLayers(stations.features);
    this._buildWaterLayer(water.features);
    this._buildDistrictLayer(districts.features);
    this._buildTempOverlays();
    this._buildRouteLayer(routes.features);
    this._buildHitzroutenLayer(hitzrouten.features);
    this._buildMvgLayer(mvgLines.features, mvgStops.features);
    this._buildBusLayer(busLines.features, busStops.features);
    this._buildSbahnLayer(sbahn.features, sbahnStops.features);

    // Re-render detail panel on language change; close stale popups
    document.addEventListener('langchange', () => {
      if (this.map) this.map.closePopup();
      if (this.detailEl?.classList.contains('open')) {
        const props = this.currentPoints[this.currentPointIndex];
        if (props) this.openDetail(props);
      }
    });

    this.showAll();
  }

  async _fetch(path) {
    const r = await fetch(path);
    return r.json();
  }

  /* ── Station layers ────────────────────────────────────── */

  _buildStationLayers(features) {
    this.allStations = features;

    for (const cat of ['aktiv', 'kulturell', 'nachhaltig']) {
      this.stationLayers[cat] = L.featureGroup();
    }

    features.forEach(feat => {
      const props = feat.properties;
      const cat   = typToCategory(props.typ, props.name);
      const cfg   = CAT[cat];
      const [lng, lat] = feat.geometry.coordinates;

      const icon = L.divIcon({
        className: '',
        html: `<div class="map-marker" style="background:${cfg.color}" title="${props.name}">${cfg.emoji}</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 38],
        popupAnchor: [0, -40],
      });

      const marker = L.marker([lat, lng], { icon });

      marker.bindPopup('', { maxWidth: 230, closeButton: false });

      marker.on('popupopen', (e) => {
        // Always render with current language
        e.popup.setContent(this._stationPopupHTML(props, cat));
        const popupEl = e.popup.getElement();
        if (!popupEl) return;
        const btn = popupEl.querySelector('.custom-popup__btn[data-id]');
        if (!btn) return;
        const fresh = btn.cloneNode(true);
        btn.replaceWith(fresh);
        fresh.addEventListener('click', () => {
          this.map.closePopup();
          this.openDetailById(fresh.dataset.id);
        });
      });

      this.stationLayers[cat].addLayer(marker);
    });
  }

  _stationPopupHTML(props, cat) {
    const cfg      = CAT[cat];
    const id       = encodeURIComponent(props.name);
    const catLabel = t(`cat.${cat === 'kulturell' ? 'kult' : cat === 'nachhaltig' ? 'nach' : 'aktiv'}.label`);
    const name     = stationProp(props, 'name') || props.name;
    const typ      = stationProp(props, 'typ');
    return `
      <div class="custom-popup">
        <div class="custom-popup__cat" style="color:${cfg.color}">${cfg.emoji} ${catLabel}</div>
        <div class="custom-popup__name">${name}</div>
        <div class="custom-popup__sub">${typ}</div>
        <button class="custom-popup__btn" data-id="${id}">${t('popup.details')}</button>
      </div>`;
  }

  /* ── Water layer ───────────────────────────────────────── */

  _buildWaterLayer(features) {
    const waterIcon = L.divIcon({
      className: '',
      html: `<div class="map-marker-water">💧</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -16],
    });

    this.waterLayer = L.featureGroup();
    features.forEach(feat => {
      const [lng, lat] = feat.geometry.coordinates;
      const props = feat.properties;
      const m = L.marker([lat, lng], { icon: waterIcon });
      m.bindPopup(`
        <div class="custom-popup" style="min-width:160px">
          <div class="custom-popup__cat" style="color:#1d5299">${t('popup.water.label')}</div>
          <div class="custom-popup__name">${props.bezeichnun || t('map.water')}</div>
          ${props.bemerkung ? `<div class="custom-popup__sub">${props.bemerkung}</div>` : ''}
        </div>`, { maxWidth: 200, closeButton: false });
      this.waterLayer.addLayer(m);
    });
  }

  /* ── District layer ────────────────────────────────────── */

  _buildDistrictLayer(features) {
    this.districtLayer = L.geoJSON({ type: 'FeatureCollection', features }, {
      style: {
        color:       '#2d6a4f',
        weight:      1.5,
        opacity:     0.7,
        fillColor:   '#2d6a4f',
        fillOpacity: 0.04,
        dashArray:   '4 4',
      },
      onEachFeature: (feat, layer) => {
        const p = feat.properties;
        layer.bindTooltip(p.sb_name, {
          permanent: false,
          direction: 'center',
          className: 'district-tooltip',
        });
        layer.on('mouseover', () => layer.setStyle({ fillOpacity: 0.12, weight: 2 }));
        layer.on('mouseout',  () => this.districtLayer.resetStyle(layer));
        layer.on('click', () => {
          const ha = (p.flaeche_qm / 10000).toFixed(0);
          layer.bindPopup(`
            <div class="custom-popup">
              <div class="custom-popup__cat" style="color:#2d6a4f">${t('popup.district.pfx')} ${p.sb_nummer}</div>
              <div class="custom-popup__name">${p.sb_name}</div>
              <div class="custom-popup__sub">${ha} ${t('popup.district.area')}</div>
            </div>`).openPopup();
        });
      }
    });
  }

  /* ── Route layer (GPX tracks) ──────────────────────────── */

  _buildRouteLayer(features) {
    this.routeLayer = L.featureGroup();

    const ROUTE_NUM = {
      'route_stadtmitte': 1,
      'route_nymphenburg': 2,
      'route_forst': 3,
    };

    features.forEach(feat => {
      const p = feat.properties;
      const n = ROUTE_NUM[p.id];

      // Draw the track
      const line = L.geoJSON(feat, {
        style: {
          color:   p.color,
          weight:  4,
          opacity: 0.8,
          lineJoin: 'round',
          lineCap: 'round',
          dashArray: null,
        }
      });

      // Start marker
      const startCoord = feat.geometry.coordinates[0];
      const startIcon = L.divIcon({
        className: '',
        html: `<div class="route-start-marker" title="${p.name}">▶</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      const startMarker = L.marker([startCoord[1], startCoord[0]], { icon: startIcon });

      startMarker.bindPopup('', { maxWidth: 240, closeButton: false });

      startMarker.on('popupopen', (e) => {
        const name  = n ? t(`route.${n}.name`) : p.name;
        const type  = n ? t(`route.${n}.type`) : p.routeType;
        const meta  = n ? t(`route.${n}.meta`) : `${p.distance} · ${p.duration} · ${p.routeType}`;
        const desc  = n ? t(`route.${n}.desc`) : p.desc;
        e.popup.setContent(`
          <div class="custom-popup">
            <div class="custom-popup__cat" style="color:${p.color}">🏃 ${type}</div>
            <div class="custom-popup__name">${name}</div>
            <div class="custom-popup__sub">${meta}</div>
            <div class="custom-popup__desc">${desc}</div>
          </div>`);
      });

      line.on('click', () => startMarker.openPopup());

      // Waypoint markers (only Restaurants/POIs, skip generic blue flags)
      p.waypoints.forEach(wpt => {
        if (!wpt.name) return;
        const wptIcon = L.divIcon({
          className: '',
          html: `<div class="route-wpt-marker" title="${wpt.name}">${wpt.type?.includes('Restaurant') ? '🍺' : '📍'}</div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
        const m = L.marker([wpt.coords[1], wpt.coords[0]], { icon: wptIcon });
        m.bindTooltip(() => getLang() === 'en' ? (wpt.nameEn || wpt.name) : wpt.name,
          { direction: 'top', className: 'district-tooltip' });
        this.routeLayer.addLayer(m);
      });

      this.routeLayer.addLayer(line);
      this.routeLayer.addLayer(startMarker);
    });
  }

  /* ── Hitzerouten layer (per category) ─────────────────── */

  _buildHitzroutenLayer(features) {
    features.forEach(feat => {
      const p   = feat.properties;
      const cat = p.category;
      if (!(cat in this.hitzroutenLayers)) return;

      const group = this.hitzroutenLayers[cat] = L.featureGroup();

      const line = L.geoJSON(feat, {
        style: {
          color:     p.color,
          weight:    4,
          opacity:   0.82,
          dashArray: '10, 6',
          lineJoin:  'round',
          lineCap:   'round',
        },
      });

      const startCoord = feat.geometry.coordinates[0];
      const startIcon  = L.divIcon({
        className: '',
        html: `<div class="hitze-start-marker" style="border-color:${p.color};color:${p.color}">❄️</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
      const startMarker = L.marker([startCoord[1], startCoord[0]], { icon: startIcon });

      startMarker.bindPopup('', { maxWidth: 260, closeButton: false });
      startMarker.on('popupopen', (e) => {
        const en       = getLang() === 'en';
        const name     = en ? (p.nameEn     || p.name)      : p.name;
        const type     = en ? (p.routeTypeEn || p.routeType) : p.routeType;
        const desc     = en ? (p.descEn     || p.desc)      : p.desc;
        const shadeLbl = t('hitze.shade');
        e.popup.setContent(`
          <div class="custom-popup">
            <div class="custom-popup__cat" style="color:${p.color}">🌡️ ${type}</div>
            <div class="custom-popup__name">${name}</div>
            <div class="custom-popup__sub">${p.distance} · ${p.duration} · <span style="color:${p.color};font-weight:700">${shadeLbl}: ${p.shade}</span></div>
            <div class="custom-popup__desc">${desc}</div>
          </div>`);
      });
      line.on('click', () => startMarker.openPopup());

      p.waypoints.forEach(wpt => {
        if (!wpt.name) return;
        const wptIcon = L.divIcon({
          className: '',
          html: `<div class="hitze-wpt-marker" style="background:${p.color}"></div>`,
          iconSize: [10, 10],
          iconAnchor: [5, 5],
        });
        const m = L.marker([wpt.coords[1], wpt.coords[0]], { icon: wptIcon });
        m.bindTooltip(
          () => getLang() === 'en' ? (wpt.nameEn || wpt.name) : wpt.name,
          { direction: 'top', className: 'district-tooltip' }
        );
        group.addLayer(m);
      });

      group.addLayer(line);
      group.addLayer(startMarker);
    });
  }

  _updateHitzroutenVisibility() {
    if (!this.showHitzrouten) return;
    for (const cat of ['aktiv', 'kulturell', 'nachhaltig']) {
      const lg = this.hitzroutenLayers[cat];
      if (!lg) continue;
      const shouldShow = this.currentCategory === 'all' || this.currentCategory === cat;
      if (shouldShow && !this.map.hasLayer(lg)) this.map.addLayer(lg);
      if (!shouldShow && this.map.hasLayer(lg))  this.map.removeLayer(lg);
    }
  }

  toggleHitzrouten(show) {
    this.showHitzrouten = show;
    if (show) {
      this._updateHitzroutenVisibility();
    } else {
      for (const cat of ['aktiv', 'kulturell', 'nachhaltig']) {
        const lg = this.hitzroutenLayers[cat];
        if (lg && this.map.hasLayer(lg)) this.map.removeLayer(lg);
      }
    }
  }

  /* ── Temperature overlays ──────────────────────────────── */

  _buildTempOverlays() {
    for (const time of ['morgen', 'mittag', 'abend']) {
      const b = this.tempBounds[time]; // [[sw_lat,sw_lng],[ne_lat,ne_lng]]
      this.tempOverlays[time] = L.imageOverlay(
        `data/temp_${time}.png`,
        [b[0], b[1]],
        { opacity: 0.55, interactive: false, zIndex: 200 }
      );
    }
  }

  /* ── MVG Netz layer ───────────────────────────────────── */

  _buildMvgLayer(lineFeatures, stopFeatures) {
    // Lines
    this.mvgLineLayer = L.geoJSON({ type: 'FeatureCollection', features: lineFeatures }, {
      style: feat => ({
        color:   feat.properties.color || '#005DAA',
        weight:  2.5,
        opacity: 0.85,
        lineJoin: 'round',
        lineCap:  'round',
      }),
      onEachFeature: (feat, layer) => {
        const p = feat.properties;
        if (p.ref) {
          const icon = p.type === 'tram' ? '🚋' : '🚇';
          layer.bindTooltip(`${icon} ${p.ref}`, { sticky: true, className: 'district-tooltip' });
        }
      },
    });

    // Stops – shown only at zoom ≥ 13
    const stopIcon = L.divIcon({
      className: '',
      html: '<div class="mvg-stop-dot"></div>',
      iconSize: [8, 8],
      iconAnchor: [4, 4],
    });

    this.mvgStopLayer = L.featureGroup();
    stopFeatures.forEach(feat => {
      const [lng, lat] = feat.geometry.coordinates;
      const p = feat.properties;
      const m = L.marker([lat, lng], { icon: stopIcon });
      const label = p.lines ? `${p.name}<br><small>${p.lines}</small>` : p.name;
      if (label) m.bindTooltip(label, { direction: 'top', className: 'district-tooltip' });
      this.mvgStopLayer.addLayer(m);
    });

    // Show/hide stops based on zoom
    this.map.on('zoomend', () => {
      if (!this.showMvg) return;
      if (this.map.getZoom() >= 13) {
        if (!this.map.hasLayer(this.mvgStopLayer)) this.map.addLayer(this.mvgStopLayer);
      } else {
        if (this.map.hasLayer(this.mvgStopLayer)) this.map.removeLayer(this.mvgStopLayer);
      }
    });
  }

  /* ── Bus layer ────────────────────────────────────────── */

  _buildBusLayer(lineFeatures, stopFeatures) {
    this.busLineLayer = L.geoJSON({ type: 'FeatureCollection', features: lineFeatures }, {
      style: () => ({
        color:   '#0080C8',
        weight:  1.5,
        opacity: 0.75,
        lineJoin: 'round',
        lineCap:  'round',
      }),
      onEachFeature: (feat, layer) => {
        const p = feat.properties;
        if (p.ref) layer.bindTooltip(`🚌 ${p.ref}`, { sticky: true, className: 'district-tooltip' });
      },
    });

    const stopIcon = L.divIcon({
      className: '',
      html: '<div class="bus-stop-dot"></div>',
      iconSize: [6, 6],
      iconAnchor: [3, 3],
    });

    this.busStopLayer = L.featureGroup();
    stopFeatures.forEach(feat => {
      const [lng, lat] = feat.geometry.coordinates;
      const p = feat.properties;
      const m = L.marker([lat, lng], { icon: stopIcon });
      const label = p.lines ? `${p.name}<br><small>${p.lines}</small>` : p.name;
      if (label) m.bindTooltip(label, { direction: 'top', className: 'district-tooltip' });
      this.busStopLayer.addLayer(m);
    });

    this.map.on('zoomend', () => {
      if (!this.showBus) return;
      if (this.map.getZoom() >= 15) {
        if (!this.map.hasLayer(this.busStopLayer)) this.map.addLayer(this.busStopLayer);
      } else {
        if (this.map.hasLayer(this.busStopLayer)) this.map.removeLayer(this.busStopLayer);
      }
    });
  }

  /* ── S-Bahn & Regio layer ──────────────────────────────── */

  _buildSbahnLayer(lineFeatures, stopFeatures) {
    this.sbahnLayer = L.geoJSON({ type: 'FeatureCollection', features: lineFeatures }, {
      style: feat => {
        const color = feat.properties.color || '#5AA632';
        return {
          color,
          weight:  color === '#000000' ? 3.5 : 3,
          opacity: 0.9,
          lineJoin: 'round',
          lineCap:  'round',
        };
      },
      onEachFeature: (feat, layer) => {
        const p = feat.properties;
        if (p.ref) layer.bindTooltip(`🚆 ${p.ref}`, { sticky: true, className: 'district-tooltip' });
      },
    });

    // Stop markers (shown at zoom >= 11)
    const stopIcon = L.divIcon({
      className: '',
      html: '<div class="sbahn-stop-dot"></div>',
      iconSize: [10, 10],
      iconAnchor: [5, 5],
    });

    this.sbahnStopLayer = L.featureGroup();
    stopFeatures.forEach(feat => {
      const [lng, lat] = feat.geometry.coordinates;
      const p = feat.properties;
      const m = L.marker([lat, lng], { icon: stopIcon });
      const label = p.lines ? `🚆 ${p.name}<br><small>${p.lines}</small>` : `🚆 ${p.name}`;
      m.bindTooltip(label, { direction: 'top', className: 'district-tooltip' });
      this.sbahnStopLayer.addLayer(m);
    });

    this.map.on('zoomend', () => {
      if (!this.showSbahn) return;
      if (this.map.getZoom() >= 11) {
        if (!this.map.hasLayer(this.sbahnStopLayer)) this.map.addLayer(this.sbahnStopLayer);
      } else {
        if (this.map.hasLayer(this.sbahnStopLayer)) this.map.removeLayer(this.sbahnStopLayer);
      }
    });
  }

  /* ── Public API ────────────────────────────────────────── */

  showAll() {
    this.currentCategory = 'all';
    this.currentPoints   = this.allStations.map(f => f.properties);
    this._updateStationVisibility('all');
    this._updateRouteVisibility(false);
    this._updateHitzroutenVisibility();
    this.map.setView([48.137, 11.576], 12);
  }

  showCategory(category) {
    this.currentCategory = category;
    this.currentPoints   = this.allStations
      .filter(f => typToCategory(f.properties.typ, f.properties.name) === category)
      .map(f => f.properties);
    this._updateStationVisibility(category);
    this._updateRouteVisibility(category === 'aktiv');
    this._updateHitzroutenVisibility();

    const lg = this.stationLayers[category];
    if (lg && this.map.hasLayer(lg)) {
      try { this.map.fitBounds(lg.getBounds(), { padding: [60, 60], maxZoom: 14 }); } catch (_) {}
    }
  }

  _updateRouteVisibility(show) {
    if (!this.routeLayer) return;
    if (show && !this.map.hasLayer(this.routeLayer)) this.map.addLayer(this.routeLayer);
    if (!show && this.map.hasLayer(this.routeLayer))  this.map.removeLayer(this.routeLayer);
  }

  _updateStationVisibility(filter) {
    for (const [cat, lg] of Object.entries(this.stationLayers)) {
      const show = filter === 'all' || filter === cat;
      if (show && !this.map.hasLayer(lg)) this.map.addLayer(lg);
      if (!show && this.map.hasLayer(lg)) this.map.removeLayer(lg);
    }
  }

  /* ── Nearest station ──────────────────────────────────── */

  _haversine(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 +
              Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }

  showNearest(lat, lng) {
    this.clearNearest();

    // User location marker
    const userIcon = L.divIcon({
      className: '',
      html: '<div class="user-location-dot"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    this.userMarker = L.marker([lat, lng], { icon: userIcon, zIndexOffset: 1000 }).addTo(this.map);
    this.userMarker.bindTooltip(() => t('map.youarehere'), { permanent: false, className: 'district-tooltip' });

    // Sort all stations by distance
    const ranked = this.allStations.map(f => ({
      props: f.properties,
      coords: f.geometry.coordinates,
      dist: this._haversine(lat, lng, f.geometry.coordinates[1], f.geometry.coordinates[0]),
    })).sort((a, b) => a.dist - b.dist).slice(0, 3);

    // Distance badges
    ranked.forEach((item, i) => {
      const d = item.dist < 1
        ? `${Math.round(item.dist * 1000)} m`
        : `${item.dist.toFixed(1)} km`;
      const badge = L.marker([item.coords[1], item.coords[0]], {
        icon: L.divIcon({
          className: '',
          html: `<div class="nearest-badge">${i === 0 ? '📍 ' : ''}${d}</div>`,
          iconSize: null,
          iconAnchor: [-4, 36],
        }),
        zIndexOffset: 900 - i,
        interactive: false,
      }).addTo(this.map);
      this.nearestHighlights.push(badge);
    });

    // Fit bounds: user + top 3
    const bounds = L.latLngBounds([[lat, lng]]);
    ranked.forEach(item => bounds.extend([item.coords[1], item.coords[0]]));
    this.map.fitBounds(bounds, { padding: [70, 70], maxZoom: 15 });

    // Open nearest in detail panel after pan settles
    if (ranked.length) {
      setTimeout(() => this.openDetailById(encodeURIComponent(ranked[0].props.name)), 700);
    }
  }

  clearNearest() {
    if (this.userMarker) { this.map.removeLayer(this.userMarker); this.userMarker = null; }
    this.nearestHighlights.forEach(m => this.map.removeLayer(m));
    this.nearestHighlights = [];
  }

  // Toggle extra layers
  toggleWater(show) {
    this.showWater = show;
    if (show) { if (!this.map.hasLayer(this.waterLayer)) this.map.addLayer(this.waterLayer); }
    else       { if (this.map.hasLayer(this.waterLayer))  this.map.removeLayer(this.waterLayer); }
  }

  toggleDistricts(show) {
    this.showDistricts = show;
    if (show) { if (!this.map.hasLayer(this.districtLayer)) this.map.addLayer(this.districtLayer); }
    else       { if (this.map.hasLayer(this.districtLayer))  this.map.removeLayer(this.districtLayer); }
  }

  toggleTemp(show, time) {
    // Remove all overlays first
    for (const ov of Object.values(this.tempOverlays)) {
      if (this.map.hasLayer(ov)) this.map.removeLayer(ov);
    }
    this.showTemp = show;
    if (show) {
      const t = time || this.currentTempTime;
      this.currentTempTime = t;
      this.activeTemp = this.tempOverlays[t];
      this.map.addLayer(this.activeTemp);
    }
  }

  setTempTime(time) {
    this.currentTempTime = time;
    if (this.showTemp) this.toggleTemp(true, time);
  }

  setTempOpacity(val) {
    for (const ov of Object.values(this.tempOverlays)) {
      ov.setOpacity(val);
    }
  }

  toggleMvg(show) {
    this.showMvg = show;
    if (show) {
      if (!this.map.hasLayer(this.mvgLineLayer)) this.map.addLayer(this.mvgLineLayer);
      if (this.map.getZoom() >= 13 && !this.map.hasLayer(this.mvgStopLayer)) {
        this.map.addLayer(this.mvgStopLayer);
      }
    } else {
      if (this.map.hasLayer(this.mvgLineLayer))  this.map.removeLayer(this.mvgLineLayer);
      if (this.map.hasLayer(this.mvgStopLayer))  this.map.removeLayer(this.mvgStopLayer);
    }
  }

  toggleBus(show) {
    this.showBus = show;
    if (show) {
      if (!this.map.hasLayer(this.busLineLayer)) this.map.addLayer(this.busLineLayer);
      if (this.map.getZoom() >= 15 && !this.map.hasLayer(this.busStopLayer)) {
        this.map.addLayer(this.busStopLayer);
      }
    } else {
      if (this.map.hasLayer(this.busLineLayer))  this.map.removeLayer(this.busLineLayer);
      if (this.map.hasLayer(this.busStopLayer))  this.map.removeLayer(this.busStopLayer);
    }
  }

  toggleSbahn(show) {
    this.showSbahn = show;
    if (show) {
      if (!this.map.hasLayer(this.sbahnLayer)) this.map.addLayer(this.sbahnLayer);
      if (this.map.getZoom() >= 11 && !this.map.hasLayer(this.sbahnStopLayer)) {
        this.map.addLayer(this.sbahnStopLayer);
      }
    } else {
      if (this.map.hasLayer(this.sbahnLayer))     this.map.removeLayer(this.sbahnLayer);
      if (this.map.hasLayer(this.sbahnStopLayer)) this.map.removeLayer(this.sbahnStopLayer);
    }
  }

  /* ── Visited state ─────────────────────────────────────── */

  _getVisited() {
    try { return new Set(JSON.parse(localStorage.getItem('kk_visited') || '[]')); }
    catch { return new Set(); }
  }

  _saveVisited(set) {
    localStorage.setItem('kk_visited', JSON.stringify([...set]));
  }

  toggleVisited(name) {
    const visited = this._getVisited();
    if (visited.has(name)) visited.delete(name);
    else visited.add(name);
    this._saveVisited(visited);
    const isNow = visited.has(name);
    const btn = this.detailEl?.querySelector('#btn-visited');
    if (btn) {
      btn.textContent = isNow ? `✓ ${t('detail.visited.done')}` : t('detail.visited');
      btn.classList.toggle('active', isNow);
    }
    this.renderVisitedCarousel();
  }

  renderVisitedCarousel() {
    const section  = document.getElementById('visited-section');
    const carousel = document.getElementById('visited-carousel');
    if (!section || !carousel) return;
    const visited = this._getVisited();
    if (visited.size === 0) { section.classList.add('hidden'); return; }
    section.classList.remove('hidden');
    const lang = getLang();
    carousel.innerHTML = [...visited].map(name => {
      const details = getStationDetails(name, lang);
      if (!details) return '';
      const cat      = STATION_CATEGORY[name] || 'nachhaltig';
      const cfg      = CAT[cat];
      const catKey   = cat === 'kulturell' ? 'kult' : cat === 'nachhaltig' ? 'nach' : 'aktiv';
      const catLabel = t(`cat.${catKey}.label`);
      const ratingHTML = details.rating ? (() => {
        const { stars, count } = details.rating;
        const pct      = (stars / 5 * 100).toFixed(1);
        const countFmt = count.toLocaleString('de-DE');
        return `<div class="station-rating station-rating--sm">
          <span class="station-rating__value">${stars.toFixed(1)}</span>
          <div class="station-rating__stars">
            <span class="station-rating__stars-bg">★★★★★</span>
            <span class="station-rating__stars-fg" style="width:${pct}%">★★★★★</span>
          </div>
          <span class="station-rating__count">(${countFmt})</span>
        </div>`;
      })() : '';
      const imgHTML = details.image
        ? `<div class="visited-card__img-wrap"><img class="visited-card__img" src="${details.image}" alt="${name}" loading="lazy"></div>`
        : `<div class="visited-card__img-wrap visited-card__img-wrap--empty">${cfg.emoji}</div>`;
      return `<div class="visited-card">
        ${imgHTML}
        <div class="visited-card__body">
          <span class="visited-card__badge badge--${cat}">${cfg.emoji} ${catLabel}</span>
          <div class="visited-card__name">${name}</div>
          ${ratingHTML}
          <button class="visited-card__btn" data-id="${encodeURIComponent(name)}">${t('popup.details')} →</button>
        </div>
      </div>`;
    }).filter(Boolean).join('');
    carousel.querySelectorAll('.visited-card__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.__openMap?.();
        setTimeout(() => this.openDetailById(btn.dataset.id), 450);
      });
    });
  }

  /* ── Detail panel ──────────────────────────────────────── */

  openDetailById(encodedName) {
    const name = decodeURIComponent(encodedName);
    const feat = this.allStations.find(f => f.properties.name === name);
    if (!feat) return;

    const cat = typToCategory(feat.properties.typ);
    // Build point list from current category context
    this.currentPoints = this.currentCategory === 'all'
      ? this.allStations.map(f => f.properties)
      : this.allStations.filter(f => typToCategory(f.properties.typ) === this.currentCategory).map(f => f.properties);

    this.currentPointIndex = this.currentPoints.findIndex(p => p.name === name);
    this.openDetail(this.currentPoints[this.currentPointIndex]);
  }

  openDetail(props) {
    if (!props) return;
    const cat      = typToCategory(props.typ, props.name);
    const cfg      = CAT[cat];
    const total    = this.currentPoints.length;
    const idx      = this.currentPointIndex;
    const name     = stationProp(props, 'name') || props.name;
    const subtitle = stationProp(props, 'typ');
    const desc     = stationProp(props, 'Beschr');
    const details  = getStationDetails(props.name, getLang());

    const stationFeat = this.allStations.find(f => f.properties.name === props.name);
    const transitHTML = stationFeat ? (() => {
      const [lng, lat] = stationFeat.geometry.coordinates;
      const gUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=transit`;
      const aUrl = `https://maps.apple.com/maps?daddr=${lat},${lng}&dirflg=r`;
      const mvgUrl = `https://www.mvg.de/verbindungen.html`;
      return `<div class="point-detail__transit">
        <span class="point-detail__transit-label">${t('detail.transit')}</span>
        <div class="point-detail__transit-btns">
          <a class="transit-btn" href="${gUrl}" target="_blank" rel="noopener">🗺️ Google Maps</a>
          <a class="transit-btn" href="${aUrl}" target="_blank" rel="noopener">🍎 Apple Maps</a>
          <a class="transit-btn" href="${mvgUrl}" target="_blank" rel="noopener">🚇 MVG</a>
        </div>
      </div>`;
    })() : '';

    const ratingHTML = details?.rating ? (() => {
      const { stars, count } = details.rating;
      const pct      = (stars / 5 * 100).toFixed(1);
      const countFmt = count.toLocaleString('de-DE');
      const lbl      = getLang() === 'en' ? 'reviews' : 'Bewertungen';
      return `<div class="station-rating">
        <span class="station-rating__value">${stars.toFixed(1)}</span>
        <div class="station-rating__stars">
          <span class="station-rating__stars-bg">★★★★★</span>
          <span class="station-rating__stars-fg" style="width:${pct}%">★★★★★</span>
        </div>
        <span class="station-rating__count">(${countFmt} ${lbl})</span>
      </div>`;
    })() : '';

    const factsHTML = details ? `
      <div class="point-detail__facts">
        <div class="point-detail__fact">
          <span class="point-detail__fact-icon">🚇</span>
          <div>
            <div class="point-detail__fact-label">${t('detail.fact.transit')}</div>
            <div class="point-detail__fact-value">${details.erreichbarkeit}</div>
          </div>
        </div>
        <div class="point-detail__fact">
          <span class="point-detail__fact-icon">🎯</span>
          <div>
            <div class="point-detail__fact-label">${t('detail.fact.activities')}</div>
            <div class="point-detail__fact-value">${details.aktivitaeten}</div>
          </div>
        </div>
        <div class="point-detail__fact">
          <span class="point-detail__fact-icon">🌍</span>
          <div>
            <div class="point-detail__fact-label">${t('detail.fact.climate')}</div>
            <div class="point-detail__fact-value">${details.klimabezug}</div>
          </div>
        </div>
        <div class="point-detail__fact">
          <span class="point-detail__fact-icon">💡</span>
          <div>
            <div class="point-detail__fact-label">${t('detail.fact.tip')}</div>
            <div class="point-detail__fact-value">${details.tipp}</div>
          </div>
        </div>
        ${details.link ? `
        <a class="point-detail__mehr-infos" href="${details.link}" target="_blank" rel="noopener noreferrer">
          ${t('detail.fact.more')} <span aria-hidden="true">→</span>
        </a>` : ''}
      </div>` : '';

    const visited   = this._getVisited();
    const isVisited = visited.has(props.name);
    const visitedHTML = `<button class="btn-visited${isVisited ? ' active' : ''}" id="btn-visited">
      ${isVisited ? `✓ ${t('detail.visited.done')}` : t('detail.visited')}
    </button>`;

    const imageHTML = details?.image
      ? `<div class="point-detail__img-wrap">
           <img class="point-detail__img" src="${details.image}" alt="${name}" loading="lazy">
         </div>`
      : '';

    this.detailEl.innerHTML = `
      <div class="point-detail__handle"></div>
      <button class="btn-close-detail" id="btn-close-detail" aria-label="Schließen">✕</button>
      ${imageHTML}
      <div class="point-detail__body">
        <span class="point-detail__category-badge badge--${cat}">
          ${cfg.emoji} ${t(`cat.${cat === 'kulturell' ? 'kult' : cat === 'nachhaltig' ? 'nach' : 'aktiv'}.label`)}
        </span>
        <h3 class="point-detail__name">${name}</h3>
        <p class="point-detail__subtitle">${subtitle}</p>
        ${ratingHTML}
        <p class="point-detail__desc">${desc}</p>
        ${factsHTML}
        ${transitHTML}
        ${visitedHTML}
        <div class="point-detail__nav">
          <button class="point-nav-btn" id="btn-prev" ${idx === 0 ? 'disabled' : ''}>${t('detail.prev')}</button>
          <span class="point-detail__nav-counter">${idx + 1} / ${total}</span>
          <button class="point-nav-btn" id="btn-next" ${idx === total - 1 ? 'disabled' : ''}>${t('detail.next')}</button>
        </div>
      </div>`;

    this.detailEl.classList.add('open');

    this.detailEl.querySelector('#btn-visited')?.addEventListener('click', () => {
      this.toggleVisited(props.name);
    });

    this.detailEl.querySelector('#btn-close-detail').addEventListener('click', () => {
      this.detailEl.classList.remove('open');
    });
    this.detailEl.querySelector('#btn-prev')?.addEventListener('click', () => {
      if (this.currentPointIndex > 0) {
        this.currentPointIndex--;
        this.openDetail(this.currentPoints[this.currentPointIndex]);
        this._panTo(this.currentPoints[this.currentPointIndex].name);
      }
    });
    this.detailEl.querySelector('#btn-next')?.addEventListener('click', () => {
      if (this.currentPointIndex < this.currentPoints.length - 1) {
        this.currentPointIndex++;
        this.openDetail(this.currentPoints[this.currentPointIndex]);
        this._panTo(this.currentPoints[this.currentPointIndex].name);
      }
    });
  }

  _panTo(name) {
    const feat = this.allStations.find(f => f.properties.name === name);
    if (feat) {
      const [lng, lat] = feat.geometry.coordinates;
      this.map.panTo([lat, lng], { animate: true, duration: 0.5 });
    }
  }

  invalidateSize() {
    this.map?.invalidateSize();
  }
}
