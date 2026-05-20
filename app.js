/* ── Image helpers ── */
const imgUrl = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/* ── Tag config ── */
const TAG_CONFIG = {
  swim:    { cls: 'tag-swim',    label: 'Nuoto' },
  views:   { cls: 'tag-views',   label: 'Panorama' },
  food:    { cls: 'tag-food',    label: 'Cucina' },
  drive:   { cls: 'tag-drive',   label: 'Guida' },
  offroad: { cls: 'tag-offroad', label: 'Fuoristrada' },
};

function tagHtml(tag) {
  const cfg = TAG_CONFIG[tag] || { cls: 'tag-views', label: tag };
  return `<span class="tag ${cfg.cls}">${cfg.label}</span>`;
}

/* ── Gallery photo switch (called from inline onclick) ── */
function switchPhoto(dayNum, src, el) {
  const img = document.getElementById(`day-main-${dayNum}`);
  if (img) {
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = src;
      img.onload = img.onerror = () => { img.style.opacity = '1'; };
    }, 150);
  }
  const gallery = document.getElementById(`gallery-${dayNum}`);
  if (gallery) {
    gallery.querySelectorAll('.day-gallery-thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  }
}

/* ── Render: Day cards ── */
function renderDays() {
  const container = document.getElementById('days-container');
  if (!container) return;

  container.innerHTML = DAYS.map(day => {
    const legHtml = day.leg ? `
      <div class="leg-connector">
        <span class="leg-icon">${day.leg.icon}</span>
        <div class="leg-details">
          <span class="leg-road">${day.leg.road}</span>
          <span class="leg-sep">·</span>
          <span class="leg-dist">${day.leg.dist}</span>
          <span class="leg-sep">·</span>
          <span class="leg-time">${day.leg.time}</span>
        </div>
      </div>` : '';

    const galleryHtml = day.gallery && day.gallery.length ? `
      <div class="day-gallery" id="gallery-${day.num}">
        ${day.gallery.map((id, i) => `
          <div class="day-gallery-thumb${i === 0 ? ' active' : ''}"
               onclick="switchPhoto(${day.num},'${imgUrl(id)}',this)">
            <img src="${imgUrl(id, 300)}" alt="Foto ${i + 1}" loading="lazy">
          </div>
        `).join('')}
      </div>` : '';

    const legStops = day.leg && day.leg.legRoads
      ? ROAD_STOPS.filter(s => day.leg.legRoads.includes(s.road))
      : [];

    const stopTypeLabels = {
      beach:     '🏖️ Spiaggia',
      village:   '🏘️ Borgo',
      viewpoint: '👁️ Belvedere',
      landmark:  '🏛️ Monumento',
    };

    const stopsHtml = legStops.length ? `
      <div class="inline-stops">
        ${legStops.map(stop => `
          <div class="inline-stop-card">
            <div class="isc-img">
              <img src="${imgUrl(stop.images[0], 300)}" alt="${stop.name}" loading="lazy">
            </div>
            <div class="isc-body">
              <div class="isc-header">
                <span class="isc-type isc-type-${stop.type}">${stopTypeLabels[stop.type] || stop.type}</span>
                <span class="isc-time">⏱ ${stop.stayTime}</span>
              </div>
              <div class="isc-name">${stop.name}</div>
              <p class="isc-desc">${stop.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>` : '';

    return `
      ${legHtml}
      ${stopsHtml}
      <div class="day-card" data-day="${day.num}" id="day-card-${day.num}">
        <div class="day-card-img">
          <img id="day-main-${day.num}" src="${imgUrl(day.heroId)}" alt="${day.name}" loading="lazy"
            style="transition: opacity 0.2s ease"
            onerror="this.parentElement.style.background='linear-gradient(135deg,${day.color}22,#06090f)'">
          <div class="day-badge" style="background:${day.color}">${day.num}</div>
          <div class="day-date-chip">${day.date}</div>
        </div>
        ${galleryHtml}
        <div class="day-body">
          <h3 class="day-name">${day.name}</h3>
          <p class="day-desc">${day.desc}</p>
          <div class="tags">${day.tags.map(tagHtml).join('')}</div>
          <ul class="day-bullets">
            ${day.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
          <div class="day-highlight">${day.highlight}</div>
          <div class="day-meta">
            <div class="day-meta-item">
              <div class="day-meta-label">Dove mangiare</div>
              <div class="day-meta-value">${day.eat}</div>
            </div>
            <div class="day-meta-item">
              <div class="day-meta-label">Dove dormire</div>
              <div class="day-meta-value">${day.sleep}</div>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ── Render: Beaches ── */
function renderBeaches() {
  const grid = document.getElementById('beaches-grid');
  if (!grid) return;

  grid.innerHTML = BEACHES.map(b => `
    <div class="beach-card">
      <div class="beach-img">
        <img src="${imgUrl(b.heroId, 800)}" alt="${b.name}" loading="lazy">
      </div>
      <div class="beach-body">
        <div class="beach-emoji">${b.emoji}</div>
        <div class="beach-name">${b.name}</div>
        <div class="beach-loc">${b.loc}</div>
        <p class="beach-desc">${b.desc}</p>
        <span class="access-badge access-${b.access}">
          ${b.access === 'boat' ? '⛵' : '🚗'} ${b.accessLabel}
        </span>
      </div>
    </div>
  `).join('');
}

/* ── Render: Budget ── */
function renderBudget() {
  const tbody = document.getElementById('budget-body');
  if (!tbody) return;

  tbody.innerHTML = BUDGET_ROWS.map(row => `
    <tr>
      <td>
        <div class="budget-item-cell">
          <span class="budget-icon">${row.icon}</span>
          <span>${row.item}</span>
        </div>
      </td>
      <td class="budget-price">${row.low}</td>
      <td class="budget-price">${row.high}</td>
      <td><span class="budget-note">${row.note}</span></td>
    </tr>
  `).join('');
}

/* ── Render: Checklist ── */
function renderChecklist() {
  const list = document.getElementById('checklist-list');
  if (!list) return;

  list.innerHTML = CHECKLIST.map(item => `
    <div class="checklist-item">
      <span class="urgency-badge urgency-${item.urgency}">${item.label}</span>
      <span class="checklist-item-text">${item.item}</span>
      <span class="checklist-price">${item.price}</span>
    </div>
  `).join('');
}

/* ── Render: Tips ── */
function renderTips() {
  const grid = document.getElementById('tips-grid');
  if (!grid) return;

  grid.innerHTML = TIPS.map(tip => `
    <div class="tip-card reveal">
      <div class="tip-icon">${tip.icon}</div>
      <div class="tip-title">${tip.title}</div>
      <p class="tip-body">${tip.body}</p>
    </div>
  `).join('');
}

/* ── Map state ── */
let map, markers = [], activeDay = 1;

function createMarkerIcon(day, isActive) {
  return L.divIcon({
    className: '',
    html: `<div class="lf-marker${isActive ? ' active' : ''}" style="background:${day.color}">${day.num}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -22],
  });
}

function activateDay(dayNum) {
  if (activeDay === dayNum) return;
  activeDay = dayNum;

  const day = DAYS.find(d => d.num === dayNum);
  if (!day) return;

  map.flyTo([day.lat, day.lng], 11, { duration: 1.2, easeLinearity: 0.4 });

  markers.forEach((m, i) => {
    m.setIcon(createMarkerIcon(DAYS[i], DAYS[i].num === dayNum));
  });

  const labelDay = document.getElementById('map-label-day');
  const labelName = document.getElementById('map-label-name');
  if (labelDay) labelDay.textContent = `Giorno ${day.num} · ${day.date}`;
  if (labelName) labelName.textContent = day.name;

  document.querySelectorAll('.day-card').forEach(card => {
    card.classList.toggle('active', parseInt(card.dataset.day) === dayNum);
  });
}

/* ── OSRM road routing ── */
async function fetchRoadRoute(waypoints) {
  const coords = waypoints.map(([lat, lng]) => `${lng},${lat}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('OSRM request failed');
  const data = await res.json();
  if (data.code === 'Ok' && data.routes && data.routes[0]) {
    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
  }
  throw new Error('No route returned');
}

/* ── Leg distance labels on map ── */
let legLabelMarkers = [];

function closestIndex(coords, lat, lng) {
  let minDist = Infinity, idx = 0;
  for (let i = 0; i < coords.length; i++) {
    const [clat, clng] = coords[i];
    const d = (clat - lat) * (clat - lat) + (clng - lng) * (clng - lng);
    if (d < minDist) { minDist = d; idx = i; }
  }
  return idx;
}

function placeLegLabels(coords) {
  legLabelMarkers.forEach(m => map.removeLayer(m));
  legLabelMarkers = [];

  for (let i = 1; i < DAYS.length; i++) {
    const prev = DAYS[i - 1];
    const curr = DAYS[i];
    if (!curr.leg) continue;

    const prevIdx = closestIndex(coords, prev.lat, prev.lng);
    const currIdx = closestIndex(coords, curr.lat, curr.lng);
    const midIdx = Math.round((Math.min(prevIdx, currIdx) + Math.max(prevIdx, currIdx)) / 2);
    const [midLat, midLng] = coords[midIdx] || coords[Math.floor(coords.length / 2)];

    const icon = L.divIcon({
      className: '',
      html: `<div class="lf-leg-label">${curr.leg.icon} ${curr.leg.dist}</div>`,
      iconSize: [1, 1],
      iconAnchor: [0, 0],
    });

    const m = L.marker([midLat, midLng], { icon, interactive: false, zIndexOffset: -100 }).addTo(map);
    legLabelMarkers.push(m);
  }
}

/* ── Road stop markers ── */
function initRoadStops() {
  const typeColors = {
    beach:     '#2ec4b6',
    village:   '#c9a84c',
    viewpoint: '#e8593a',
    landmark:  '#a855f7',
  };
  const typeLabels = {
    beach:     '🏖️ Spiaggia',
    village:   '🏘️ Borgo',
    viewpoint: '👁️ Belvedere',
    landmark:  '🏛️ Monumento',
  };

  ROAD_STOPS.forEach(stop => {
    const color = typeColors[stop.type] || '#ffffff';
    const icon = L.divIcon({
      className: '',
      html: `<div class="lf-stop lf-stop-${stop.type}" style="background:${color}"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      popupAnchor: [0, -10],
    });

    const imgHtml = stop.images.slice(0, 3).map(id =>
      `<img src="${imgUrl(id, 300)}" alt="${stop.name}" loading="lazy">`
    ).join('');

    const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(map);
    marker.bindPopup(`
      <div class="stop-popup-type stop-type-${stop.type}">${typeLabels[stop.type] || stop.type}</div>
      <div class="stop-popup-name">${stop.name}</div>
      <div class="stop-popup-desc">${stop.desc}</div>
      <div class="stop-popup-time">⏱ ${stop.stayTime}</div>
      <div class="stop-popup-imgs">${imgHtml}</div>
    `, { closeButton: false, maxWidth: 290 });
  });
}

/* ── Map init ── */
function initMap() {
  map = L.map('map', {
    zoomControl: false,
    attributionControl: false,
  }).setView([42.3, 9.1], 8);

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri, Maxar, Earthstar Geographics',
    maxZoom: 18,
  }).addTo(map);

  /* Route: white border + colored line — replaced by real road geometry via OSRM */
  const routeBorder = L.polyline(ROUTE, {
    color: 'rgba(255,255,255,0.7)',
    weight: 8,
    lineJoin: 'round',
    lineCap: 'round',
  }).addTo(map);

  const routeLine = L.polyline(ROUTE, {
    color: '#e8593a',
    weight: 4,
    opacity: 1,
    lineJoin: 'round',
    lineCap: 'round',
  }).addTo(map);

  /* Place labels at straight-line midpoints immediately, re-snap to road once OSRM loads */
  placeLegLabels(ROUTE);

  fetchRoadRoute(ROUTE).then(coords => {
    routeBorder.setLatLngs(coords);
    routeLine.setLatLngs(coords);
    placeLegLabels(coords);
  }).catch(() => { /* keep straight-line fallback silently */ });

  /* Day markers */
  DAYS.forEach((day, i) => {
    const marker = L.marker([day.lat, day.lng], {
      icon: createMarkerIcon(day, i === 0),
    }).addTo(map);

    marker.bindPopup(`
      <div class="popup-name">${day.name}</div>
      <div class="popup-date">Giorno ${day.num} · ${day.date}</div>
    `, { closeButton: false, maxWidth: 180 });

    marker.on('click', () => {
      activateDay(day.num);
      const card = document.getElementById(`day-card-${day.num}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    markers.push(marker);
  });

  setTimeout(() => map.invalidateSize(), 150);
}

/* ── Scroll-spy ── */
function initScrollSpy() {
  const cards = document.querySelectorAll('.day-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const dayNum = parseInt(entry.target.dataset.day);
        activateDay(dayNum);
        const idx = dayNum - 1;
        if (markers[idx]) markers[idx].openPopup();
      }
    });
  }, {
    rootMargin: '-35% 0px -35% 0px',
    threshold: 0,
  });

  cards.forEach(card => observer.observe(card));
}

/* ── GSAP ── */
function initGSAP() {
  gsap.registerPlugin(ScrollTrigger);

  const heroBg = document.getElementById('hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      y: '30%',
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  ScrollTrigger.batch('.reveal', {
    onEnter: els => gsap.to(els, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power2.out',
      overwrite: true,
    }),
    start: 'top 88%',
  });
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  renderDays();
  renderBeaches();
  renderBudget();
  renderChecklist();
  renderTips();
});

window.addEventListener('load', () => {
  initMap();
  initRoadStops();
  initScrollSpy();
  initGSAP();
});
