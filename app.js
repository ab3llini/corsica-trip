/* ── Helpers ── */
const TAG_CONFIG = {
  swim:    { cls: 'tag-swim',    label: 'Swim' },
  views:   { cls: 'tag-views',   label: 'Views' },
  food:    { cls: 'tag-food',    label: 'Food' },
  drive:   { cls: 'tag-drive',   label: 'Drive' },
  offroad: { cls: 'tag-offroad', label: 'Off-road' },
};

function tagHtml(tag) {
  const cfg = TAG_CONFIG[tag] || { cls: 'tag-views', label: tag };
  return `<span class="tag ${cfg.cls}">${cfg.label}</span>`;
}

function imgWithFallback(src, alt, gradient) {
  return `<img src="${src}" alt="${alt}" loading="lazy"
    onerror="this.style.display='none';this.parentElement.style.background='${gradient || 'linear-gradient(135deg,#0c1220,#101828)'}'">`;
}

/* ── Render: Day cards ── */
function renderDays() {
  const container = document.getElementById('days-container');
  if (!container) return;

  container.innerHTML = DAYS.map(day => `
    <div class="day-card" data-day="${day.num}" id="day-card-${day.num}">
      <div class="day-card-img">
        ${imgWithFallback(day.img, day.name, `linear-gradient(135deg, ${day.color}22, #06090f)`)}
        <div class="day-badge" style="background:${day.color}">${day.num}</div>
        <div class="day-date-chip">${day.date}</div>
      </div>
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
            <div class="day-meta-label">Where to eat</div>
            <div class="day-meta-value">${day.eat}</div>
          </div>
          <div class="day-meta-item">
            <div class="day-meta-label">Sleep</div>
            <div class="day-meta-value">${day.sleep}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Render: Beaches ── */
function renderBeaches() {
  const grid = document.getElementById('beaches-grid');
  if (!grid) return;

  grid.innerHTML = BEACHES.map(b => `
    <div class="beach-card">
      <div class="beach-img">
        ${imgWithFallback(b.img, b.name)}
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

/* ── Map ── */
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

  // Update map position
  map.flyTo([day.lat, day.lng], 11, { duration: 1.2, easeLinearity: 0.4 });

  // Update markers
  markers.forEach((m, i) => {
    const d = DAYS[i];
    m.setIcon(createMarkerIcon(d, d.num === dayNum));
  });

  // Update label overlay
  const labelDay = document.getElementById('map-label-day');
  const labelName = document.getElementById('map-label-name');
  if (labelDay) labelDay.textContent = `Day ${day.num} · ${day.date}`;
  if (labelName) labelName.textContent = day.name;

  // Update active card styling
  document.querySelectorAll('.day-card').forEach(card => {
    card.classList.toggle('active', parseInt(card.dataset.day) === dayNum);
  });
}

function initMap() {
  map = L.map('map', {
    zoomControl: false,
    attributionControl: false,
  }).setView([42.3, 9.1], 8);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_matter/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap contributors © CARTO',
    subdomains: 'abcd',
    maxZoom: 18,
  }).addTo(map);

  // Attribution (small, bottom right)
  L.control.attribution({ position: 'bottomright', prefix: false })
    .addTo(map)
    .setPrefix('<span style="color:rgba(226,232,240,0.3);font-size:10px">© OpenStreetMap / CARTO</span>');

  // Route polyline
  L.polyline(ROUTE, {
    color: '#c9a84c',
    weight: 2.5,
    opacity: 0.55,
    dashArray: '6 8',
    lineJoin: 'round',
  }).addTo(map);

  // Markers
  DAYS.forEach((day, i) => {
    const marker = L.marker([day.lat, day.lng], {
      icon: createMarkerIcon(day, i === 0),
    }).addTo(map);

    marker.bindPopup(`
      <div class="popup-name">${day.name}</div>
      <div class="popup-date">Day ${day.num} · ${day.date}</div>
    `, { closeButton: false, maxWidth: 180 });

    marker.on('click', () => {
      activateDay(day.num);
      // scroll to the card
      const card = document.getElementById(`day-card-${day.num}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    markers.push(marker);
  });

  // Force size recalculation
  setTimeout(() => map.invalidateSize(), 150);
}

/* ── Scroll-spy: day cards → map ── */
function initScrollSpy() {
  const cards = document.querySelectorAll('.day-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const dayNum = parseInt(entry.target.dataset.day);
        activateDay(dayNum);
        // open the popup on the marker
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

  // Hero parallax — move hero-bg slower than scroll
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

  // Section reveals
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
  initScrollSpy();
  initGSAP();
});
