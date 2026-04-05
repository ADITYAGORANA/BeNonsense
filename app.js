// ─── PRODUCT DATA ───
const COLORS = {
    black:      { hex: '#1a1a1a', name: 'Black' },
    white:      { hex: '#f5f5f0', name: 'White' },
    navy:       { hex: '#1b2a4a', name: 'Navy' },
    red:        { hex: '#c0392b', name: 'Red' },
    maroon:     { hex: '#6b1a1a', name: 'Maroon' },
    offwhite:   { hex: '#f0ece0', name: 'Off-White' },
    armygreen:  { hex: '#4a5a34', name: 'Army Green' },
    powderblue: { hex: '#b0c8dc', name: 'Powder Blue' },
    beige:      { hex: '#d4c4a8', name: 'Beige' },
    lavender:   { hex: '#c8b8e0', name: 'Lavender' },
    brown:      { hex: '#6b4226', name: 'Brown' },
    rosepink:   { hex: '#e8a0a8', name: 'Rose Pink' },
    charcoal:   { hex: '#3a3a3a', name: 'Charcoal' },
    grey:       { hex: '#8a8a8a', name: 'Grey' },
};

const oversizedColors = ['black', 'white', 'navy', 'red', 'maroon', 'offwhite', 'armygreen', 'powderblue', 'beige', 'lavender', 'brown', 'rosepink', 'charcoal'];
const biorneckColors  = ['black', 'white', 'navy', 'red', 'brown', 'maroon', 'charcoal', 'offwhite', 'rosepink'];
const poloColors      = ['black', 'white', 'navy', 'grey', 'maroon', 'charcoal', 'red', 'offwhite', 'rosepink'];
const oversizedSizes  = ['S', 'M', 'L', 'XL', 'XXL'];
const regularSizes    = ['36', '38', '40', '42', '44', '46'];

const products = [
    { id: 1,  name: 'Marlboro F1',         category: 'oversized', front: 'images/p01_front.jpg', back: 'images/p01_back.jpg', color: 'offwhite',   colors: oversizedColors, sizes: oversizedSizes },
    { id: 2,  name: 'Deadpool — Do I Care',category: 'oversized', front: 'images/p02_front.jpg', back: 'images/p02_back.jpg', color: 'brown',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 3,  name: 'Break Rules',          category: 'oversized', front: 'images/p03_front.jpg', back: 'images/p03_back.jpg', color: 'maroon',     colors: oversizedColors, sizes: oversizedSizes },
    { id: 4,  name: 'Gear 5 — Sun God Nikka',category:'oversized',front: 'images/p04_front.jpg', back: 'images/p04_back.jpg', color: 'armygreen',  colors: oversizedColors, sizes: oversizedSizes },
    { id: 5,  name: 'Stay Humble',          category: 'oversized', front: 'images/p05_front.jpg', back: 'images/p05_back.jpg', color: 'beige',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 6,  name: 'Gojo Satoru',          category: 'oversized', front: 'images/p06_front.jpg', back: 'images/p06_back.jpg', color: 'black',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 7,  name: "I'm a Classic",        category: 'oversized', front: 'images/p07_front.jpg', back: 'images/p07_back.jpg', color: 'lavender',   colors: oversizedColors, sizes: oversizedSizes },
    { id: 8,  name: 'Brooklyn',             category: 'oversized', front: 'images/p08_front.jpg', back: 'images/p08_back.jpg', color: 'powderblue', colors: oversizedColors, sizes: oversizedSizes },
    { id: 9,  name: 'Caffeine Happy',       category: 'oversized', front: 'images/p09_front.jpg', back: 'images/p09_back.jpg', color: 'rosepink',   colors: oversizedColors, sizes: oversizedSizes },
    { id: 10, name: 'Sun & Moon',           category: 'oversized', front: 'images/p10_front.jpg', back: 'images/p10_back.jpg', color: 'white',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 11, name: 'Good For Nothing',     category: 'oversized', front: 'images/p11_front.jpg', back: 'images/p11_back.jpg', color: 'black',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 12, name: 'Sea Turtle',           category: 'oversized', front: 'images/p12_front.jpg', back: 'images/p12_back.jpg', color: 'beige',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 13, name: 'Hope Never Quits',     category: 'oversized', front: 'images/p13_front.jpg', back: 'images/p13_back.jpg', color: 'brown',      colors: oversizedColors, sizes: oversizedSizes },
    { id: 14, name: 'Caffeine Happy',       category: 'biorneck',  front: 'images/p14_front.jpg', back: 'images/p14_back.jpg', color: 'white',      colors: biorneckColors,  sizes: regularSizes },
    { id: 15, name: 'Samurai',              category: 'biorneck',  front: 'images/p15_front.jpg', back: 'images/p15_back.jpg', color: 'beige',      colors: biorneckColors,  sizes: regularSizes },
    { id: 16, name: 'Blood Moon Bonsai',    category: 'biorneck',  front: 'images/p16_front.jpg', back: 'images/p16_back.jpg', color: 'white',      colors: biorneckColors,  sizes: regularSizes },
    { id: 17, name: 'Thorn Mandala',        category: 'polo',      front: 'images/p17_front.jpg', back: null,                  color: 'rosepink',   colors: poloColors,      sizes: regularSizes },
    { id: 99, name: 'Born to Slay',         category: 'oversized', front: 'images/p13_back.jpg',  back: 'images/p13_front.jpg',color: 'white',      colors: oversizedColors, sizes: oversizedSizes },
];

// ─── STATE ───
let activeModal = null;
let modalImgIdx = 0;

// Track active color filter per category
const activeColorFilter = { oversized: null, biorneck: null, polo: null };

// ─── RENDER GRID (Netflix-style rows) ───
function renderGrid() {
    const container = document.getElementById('catalogueRows');

    const cats = [
        { id: 'oversized', label: 'Collection', title: 'Oversized',  colors: oversizedColors },
        { id: 'biorneck',  label: 'Collection', title: 'Bio Rneck',  colors: biorneckColors  },
        { id: 'polo',      label: 'Collection', title: 'Polo',       colors: poloColors      },
    ];

    const html = [];

    cats.forEach(c => {
        const activeColor = activeColorFilter[c.id];
        const prods = products.filter(p => {
            const catMatch = p.category === c.id;
            const colorMatch = !activeColor || p.color === activeColor;
            return catMatch && colorMatch;
        });

        // All defined colors as dot-only chips (title attribute shows name on hover)
        const catColorKeys = Object.keys(COLORS);
        const colorChips = catColorKeys.map(colorKey => {
            const col = COLORS[colorKey];
            const isActive = activeColorFilter[c.id] === colorKey;
            return `<button class="color-chip ${isActive ? 'active' : ''}"
                            style="background:${col.hex}"
                            onclick="setColorFilter('${c.id}', '${colorKey}')"
                            title="${col.name}"></button>`;
        }).join('');

        // Clear filter dot
        const clearBtn = activeColor
            ? `<button class="color-chip" style="background:transparent;border-color:rgba(255,255,255,0.4);font-size:12px;color:var(--muted);width:auto;height:22px;border-radius:10px;padding:0 8px;" onclick="setColorFilter('${c.id}', null)" title="Clear filter">✕</button>`
            : '';

        // Build product cards
        const cards = prods.length
            ? prods.map(p => cardHTML(p)).join('')
            : `<div class="no-results show" style="min-width:100%">
                    <div class="no-results-icon">😔</div>
                    <h3>No designs in this colour</h3>
                    <p style="cursor:pointer;color:var(--red)" onclick="setColorFilter('${c.id}', null)">Clear filter →</p>
               </div>`;

        // Build dot indicators
        const dotsCount = Math.max(1, Math.ceil(prods.length / 4));
        const dotsHTML = Array.from({ length: dotsCount }, (_, i) =>
            `<button class="row-dot ${i === 0 ? 'active' : ''}" data-row="${c.id}" data-dot="${i}"></button>`
        ).join('');

        html.push(`
            <div class="category-section" id="cat-${c.id}">
                <div class="category-header">
                    <span class="category-label-tag">${c.label}</span>
                    <h2 class="category-title">${c.title}</h2>
                </div>
                <div class="color-filter-row">${colorChips}${clearBtn}</div>
                <div class="filter-carousel-divider"></div>
                <div class="category-track-wrapper" id="wrap-${c.id}">
                    <div class="category-track" id="track-${c.id}">${cards}</div>
                    <div class="row-dots" id="dots-${c.id}">${dotsHTML}</div>
                </div>
            </div>
        `);
    });

    container.innerHTML = html.join('');

    // Wire up dots to scroll
    cats.forEach(c => {
        const track = document.getElementById(`track-${c.id}`);
        const dotsContainer = document.getElementById(`dots-${c.id}`);
        if (!track || !dotsContainer) return;

        const dotBtns = dotsContainer.querySelectorAll('.row-dot');
        dotBtns.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.dot);
                const cardWidth = track.querySelector('.product-card')?.offsetWidth || 280;
                const visibleCards = Math.round(track.clientWidth / (cardWidth + 16));
                track.scrollTo({ left: idx * visibleCards * (cardWidth + 16), behavior: 'smooth' });
            });
        });

        track.addEventListener('scroll', () => {
            const cardWidth = track.querySelector('.product-card')?.offsetWidth || 280;
            const visibleCards = Math.max(1, Math.round(track.clientWidth / (cardWidth + 16)));
            const scrollPos = track.scrollLeft;
            const activeIdx = Math.round(scrollPos / ((cardWidth + 16) * visibleCards));
            dotBtns.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
        });
    });
}

function setColorFilter(catId, colorKey) {
    activeColorFilter[catId] = (activeColorFilter[catId] === colorKey) ? null : colorKey;
    renderGrid();
    setTimeout(observeCards, 100);
    // Scroll back to the top of this section
    const el = document.getElementById('cat-' + catId);
    if (el) window.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' });
}

// ─── CARD HTML ───
function cardHTML(p) {
    const catLabel = p.category === 'oversized' ? 'Oversized' : p.category === 'biorneck' ? 'Bio Rneck' : 'Polo';
    return `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="card-img-wrap">
        <span class="card-badge">${catLabel}</span>
        <img class="card-img-front" src="${p.front}" alt="${p.name}" loading="lazy">
        ${p.back ? `<img class="card-img-back" src="${p.back}" alt="${p.name} back" loading="lazy">` : ''}
      </div>
      <div class="card-info">
        <div class="card-name">${p.name}</div>
      </div>
    </div>`;
}

// ─── MODAL ───
function openModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    if (p.category === 'biorneck' || p.category === 'polo') {
        alert('Coming soon');
        return;
    }

    activeModal = p;
    modalImgIdx = 0;

    const catLabel = p.category === 'oversized' ? 'Oversized' : p.category === 'biorneck' ? 'Bio Rneck' : 'Polo';
    document.getElementById('modalBadge').textContent = catLabel;
    document.getElementById('modalName').textContent = p.name;

    const track = document.getElementById('modalCarouselTrack');
    let images = [];
    if (p.images && p.images.length > 0) {
        images = [...p.images];
    } else {
        if (p.front) images.push(p.front);
        if (p.back)  images.push(p.back);
    }

    if (images.length === 1) images.push(images[0]);

    // Infinite scroll: prepend last, append first
    const clones = [images[images.length - 1], ...images, images[0]];
    track.innerHTML = clones.map(src => `<img src="${src}" alt="Product Image" loading="lazy">`).join('');
    requestAnimationFrame(() => { track.scrollLeft = track.clientWidth; });

    const nav = document.getElementById('modalGalleryNav');
    nav.innerHTML = images.map((_, i) =>
        `<button class="gallery-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></button>`
    ).join('');

    const dots = nav.querySelectorAll('.gallery-dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            track.scrollTo({ left: (index + 1) * track.clientWidth, behavior: 'smooth' });
        });
    });

    let scrollTimeout;
    track.onscroll = () => {
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        let realIdx = idx - 1;
        if (realIdx < 0) realIdx = images.length - 1;
        if (realIdx >= images.length) realIdx = 0;
        dots.forEach((d, i) => d.classList.toggle('active', i === realIdx));
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (idx === 0) track.scrollLeft = images.length * track.clientWidth;
            else if (idx === clones.length - 1) track.scrollLeft = track.clientWidth;
        }, 150);
    };

    const prevBtn = document.getElementById('modalArrowPrev');
    const nextBtn = document.getElementById('modalArrowNext');
    prevBtn.style.display = 'flex';
    nextBtn.style.display = 'flex';

    let arrowReady = true;
    prevBtn.onclick = () => {
        if (!arrowReady) return;
        arrowReady = false; setTimeout(() => arrowReady = true, 300);
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        track.scrollTo({ left: (idx - 1) * track.clientWidth, behavior: 'smooth' });
    };
    nextBtn.onclick = () => {
        if (!arrowReady) return;
        arrowReady = false; setTimeout(() => arrowReady = true, 300);
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        track.scrollTo({ left: (idx + 1) * track.clientWidth, behavior: 'smooth' });
    };

    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function closeModalOutside(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
}

document.addEventListener('keydown', e => {
    if (!document.getElementById('modalOverlay').classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
});

// ─── JUMP LINKS ───
function filterCat(cat) {
    const targetId = cat === 'all' ? 'catalogue' : 'cat-' + cat;
    const el = document.getElementById(targetId);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
}

// ─── SIZE CHART TABS ───
function switchSizeTab(which, btn) {
    document.querySelectorAll('.size-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.size-table-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('st-' + which).classList.add('active');
}

// ─── HAMBURGER ───
document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
});
document.getElementById('mobileClose').addEventListener('click', closeMobile);
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

// ─── INIT ───
renderGrid();
setTimeout(observeCards, 100);

// ─── NAVBAR SCROLL EFFECT ───
(function () {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.style.background = 'rgba(20,0,0,0.98)';
            nav.style.boxShadow = '0 2px 24px rgba(0,0,0,0.5)';
        } else {
            nav.style.background = '';
            nav.style.boxShadow = '';
        }
    }, { passive: true });
})();

// ─── ACTIVE NAV LINK HIGHLIGHT ───
(function () {
    const sections = ['home', 'catalogue', 'sizechart', 'contact'];
    const links = document.querySelectorAll('.nav-link');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(l => {
                    const href = l.getAttribute('href') || '';
                    l.style.color = (href.includes(id) || (id === 'home' && href === '#')) ? '#fff' : '';
                });
            }
        });
    }, { threshold: 0.4 });
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
})();

// ─── CARD ENTRANCE ANIMATION ───
function observeCards() {
    const cards = document.querySelectorAll('.product-card');
    const io = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.4s ease ${(i % 4) * 0.07}s, transform 0.4s ease ${(i % 4) * 0.07}s`;
        io.observe(card);
    });
}
