

// Book details
// ========================================================================================================================
const BOOKS = [
  { id: 'b1', title: 'Mickey7', author: 'Edward Ashton', category: 'Sci-Fi', year: 2022, pages: 369, rating: 4.3, color: '#2D4A8A', accent: '#F4E8C1', blurb: 'Mickey7 egy Eldobható. Egy bolygókat gyarmatosító expedíció pótolható tagjaként rendre őt bízzák meg a túl veszélyes vagy várhatóan végzetes kimenetelű küldetésekkel. Ha meghal, új testet növesztenek neki, és még az emlékeit is visszakapja.\nA hatodik megsemmisülése után már teljesen tisztában van a munkaköri leírásával, és hogy miért ez volt az egyetlen betöltetlen pozíció, amikor beadta a jelentkezését.\nEgy rutinfeladat során Mickey7 eltűnik, és mindenki halottnak hiszi. Mire visszatér a bázisra, már az új klón, Mickey8 vette át a helyét. De, mivel a többszörözést sehol nem nézik jó szemmel, ezért titkolnia kell kettős létezését, különösen egy olyan kolónián, ahol nehézkesen megy a terraformálás, fogytán az élelem, és rossz a termés.' },
  { id: 'b2', title: 'Project Hail Mary', author: 'Andy Weir', category: 'Sci-Fi', year: 2021, pages: 496, rating: 4.7, color: '#2D5F4E', accent: '#E8F4EC', blurb: "A lone astronaut.\nAn impossible mission.\nAn ally he never imagined.\nRyland Grace is the sole survivor on a desperate, last-chance mission - and if he fails, humanity and the earth itself will perish.\nExcept that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.\nAll he knows is that he's been asleep for a very, very long time. And he's just been awakened to find himself millions of miles from home, with nothing but two corpses for company.\nHis crewmates dead, his memories fuzzily returning, Ryland realizes that an impossible task now confronts him. Hurtling through space on this tiny ship, it's up to him to puzzle out an impossible scientific mystery-and conquer an extinction-level threat to our species.\nAnd with the clock ticking down and the nearest human being light-years away, he's got to do it all alone.\nOr does he?\nAn irresistible interstellar adventure as only Andy Weir could imagine it, Project Hail Mary is a tale of discovery, speculation, and survival to rival The Martian -- while taking us to places it never dreamed of going." },
  { id: 'b3', title: 'Dune', author: 'Frank Herbert', category: 'Sci-Fi', year: 2024, pages: 594, rating: 4.2, color: '#4A7C59', accent: '#F0F8F0', blurb: 'Az univerzum legfontosabb terméke a fűszer, amely meghosszabbítja az életet, lehetővé teszi az űrutazást, és élő számítógépet csinál az emberből. Az emberlakta világokat uraló Impériumban azé a hatalom, aki a fűszert birtokolja. A Padisah Császár, a bolygókat uraló Nagy Házak, az Űrliga és a titokzatos rend, a Bene Gesserit kényes hatalmi egyensúlyának, a civilizáció egészének záloga, hogy a fűszerből nem lehet hiány. Ám ez az anyag csak egy helyen található, a sivatagos, kegyetlen Arrakison, amelyet lakói, a vad fremenek csak úgy ismernek: Dűne.\nFrank Herbert legendás regénye, amely megjelenésekor elnyerte a Hugo- és a Nebula-díjat, talán a legjobb science fiction, amit valaha írtak. A Dűne hatása ma már felfoghatatlan, az elmúlt fél évszázadban olvasók milliói fedezték fel az Arrakis világának részletességét, a szöveg szépségét és a könyvben rejlő filozófiát, társadalmi és vallási gondolatokat. Herbert lehengerlő és eleven története most átdolgozott kiadásban kerül újra az olvasók elé.\n,,A modern science fiction egyik alapköve."\nChicago Tribune' },
  { id: 'b4', title: 'Milk and Honey', author: 'Rupi Kaur', category: 'Poetry', year: 2016, pages: 208, rating: 4.1, color: '#C44536', accent: '#FFF0EE', blurb: "The book is divided into four chapters, and each chapter serves a different purpose; deals with a different pain; heals a different heartache. milk and honey takes readers through a journey of the most bitter moments in life and finds sweetness in them because there is sweetness everywhere ifyou are just willing to look." },
  { id: 'b5', title: 'Metro 2033', author: 'Dmitry Glukhovsky', category: 'Sci-Fi', year: 2026, pages: 436, rating: 3.9, color: '#5C4A3A', accent: '#F5EFE8', blurb: 'Az egész világ romokban hever.\nAz emberiség majdnem teljesen elpusztult.\nMoszkva szellemvárossá változott, megmérgezte a radioaktív sugárzás, és szörnyek népesítik be. A kevés életben maradt ember a moszkvai metróban bújik meg - a Föld legnagyobb atombombabiztos óvóhelyén. A metró állomásai most városállamok, az alagutakban sötétség honol, és borzalom fészkel.\nArtyomnak az egész metróhálózaton át kell jutnia, hogy megmentse a szörnyű veszedelemtől az állomását, sőt talán az egész emberiséget.\nDmitry Glukhovsky 1979-ben született; újságíró, tévés műsorvezető - és az orosz populáris irodalom legnagyobb sztárja. 2007-ben elnyerte a "Legjobb európai debütálás" díjat.\nA Metró 2033 azóta a világ számos országában bestseller lett, és népszerű számítógépes játék is készült belőle.' },
  
  { id: 'b6', title: 'Star Wars: Heir to the Empire', author: 'Timothy Zahn', category: 'Sci-Fi', year: 1991, pages: 416, rating: 4.6, color: '#1C2833', accent: '#EAECEE', blurb: 'Öt évvel a Halálcsillag elpusztítása után a Lázadó Szövetség megalapítja az Új Köztársaságot. Ám Thrawn főadmirális, a Birodalom egyik legbriliánsabb elméje átveszi az irányítást a maradék flotta felett...' },
  { 
    id: 'b7', 
    title: 'The Fellowship of the Ring', 
    author: 'J.R.R. Tolkien', 
    category: 'Fantasy', 
    year: 1954, 
    pages: 423, 
    rating: 4.8, 
    color: '#145A32', 
    accent: '#E9F7EF', 
    blurb: 'Egy békés hobbit, Zsákos Frodó sorsa örökre megváltozik, amikor megörököl egy látszólag egyszerű gyűrűt. Kiderül, hogy ez az Egy Gyűrű, amellyel Szauron uralma alá hajthatja Középföldét.' 
  },
  { 
    id: 'b8', 
    title: 'The Last Wish', 
    author: 'Andrzej Sapkowski', 
    category: 'Fantasy', 
    year: 1993, 
    pages: 288, 
    rating: 4.5, 
    color: '#4A2311', 
    accent: '#F6DDCC', 
    blurb: 'Ríviai Geralt egy vaják: mágikusan mutálódott, könyörtelen bérgyilkos, akit egyetlen cél vezérel: elpusztítani a világot fenyegető szörnyetegeket. A Vaják-sorozat első, ikonikus novelláskötete.' 
  },
  { 
    id: 'b9', 
    title: 'A Game of Thrones', 
    author: 'George R.R. Martin', 
    category: 'Fantasy', 
    year: 1996, 
    pages: 694, 
    rating: 4.7, 
    color: '#641E16', 
    accent: '#F2D7D5', 
    blurb: 'Westeros hét királyságában az évszakok évtizedekig tarthatnak. Árulás, intrika és vérfertőzés szövi át a nemesi házak életét, miközben északon egy ősi, természetfeletti fenyegetés ébredezik.' 
  },
  { 
    id: 'b10', 
    title: 'Fahrenheit 451', 
    author: 'Ray Bradbury', 
    category: 'Sci-Fi', 
    year: 1953, 
    pages: 249, 
    rating: 4.4, 
    color: '#935116', 
    accent: '#FCF3CF', 
    blurb: 'Egy fojtogató jövőkép, ahol a tűzoltók nem eloltják a tüzet, hanem könyveket égetnek. Guy Montag tűzoltó élete egy csapásra megváltozik, amikor ráébred a nyomtatott szó erejére.' 
  },
  { 
    id: 'b11', 
    title: "Harry Potter and the Sorcerer's Stone", 
    author: 'J.K. Rowling', 
    category: 'Fantasy', 
    year: 1997, 
    pages: 309, 
    rating: 4.8, 
    color: '#7D6608', 
    accent: '#FEF9E7', 
    blurb: 'A tizenegy éves, árva Harry Potter megtudja, hogy valójában varázsló. A Roxfort Boszorkány- és Varázslóképző Szakiskolában új barátokra, varázslatos kalandokra és sötét titkokra lel.' 
  },
  { 
    id: 'b12', 
    title: 'The Divine Comedy', 
    author: 'Dante Alighieri', 
    category: 'Poetry', 
    year: 1320, 
    pages: 798, 
    rating: 4.3, 
    color: '#512E5F', 
    accent: '#F4ECF7', 
    blurb: 'A világirodalom egyik legnagyobb költői alkotása. Egy monumentális, spirituális utazás a Poklon, a Purgatóriumon és a Paradicsomon keresztül, Vergilius és Beatrice oldalán.' 
  },
  { 
    id: 'b13', 
    title: 'I, Robot', 
    author: 'Isaac Asimov', 
    category: 'Sci-Fi', 
    year: 1950, 
    pages: 253, 
    rating: 4.4, 
    color: '#154360', 
    accent: '#EAF2F8', 
    blurb: 'A modern robotika alapköveit lefektető klasszikus novelláskötet. Dr. Susan Calvin meséli el a robotok fejlődésének történetét, és a robotika három híres alaptörvényének buktatóit.' 
  },
  { 
    id: 'b14', 
    title: 'The Hobbit', 
    author: 'J.R.R. Tolkien', 
    category: 'Fantasy', 
    year: 1937, 
    pages: 310, 
    rating: 4.7, 
    color: '#1E8449', 
    accent: '#EAFAF1', 
    blurb: 'Zsákos Bilbó békés életét tizenhárom törp és egy Gandalf nevű varázsló forgatja fel, akik rábírják, hogy tartson velük a Magányos Hegyhez, visszaszerezni a sárkány őrizte kincsüket.' 
  },
  { 
    id: 'b15', 
    title: 'The Raven and Other Poems', 
    author: 'Edgar Allan Poe', 
    category: 'Poetry', 
    year: 1845, 
    pages: 120, 
    rating: 4.5, 
    color: '#17202A', 
    accent: '#EBEDEF', 
    blurb: 'Poe sötét, melankolikus és misztikus költészete a halál, a gyász és a megfoghatatlan félelmek témáit járja körbe. A kötet címadó verse a világirodalom egyik legismertebb alkotása.' 
  }
];



// Attribútumok: label, variant
// ==========================================

class FolioBadge extends HTMLElement {
  static get observedAttributes() {
    return ['label', 'variant'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const label = this.getAttribute('label') ?? '';
    const variant = this.getAttribute('variant') ?? 'default';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; margin-bottom: 16px; }
        .badge {
          display: inline-flex; align-items: center;
          padding: 5px 12px; border-radius: 999px;
          font-family: inherit; font-size: 11px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; line-height: 1;
        }
        .badge--default { background: var(--primary-2, #f5f5f5); color: var(--secondary-2, #555); border: 1px solid var(--secondary-4, #ddd); }
        .badge--accent  { background: var(--accent, #2d5f4e); color: white; border: 1px solid transparent; }
        .badge--muted   { background: transparent; color: var(--secondary-3, #888); border: 1px solid var(--secondary-4, #ddd); }
        .badge--outline { background: transparent; color: var(--accent, #2d5f4e); border: 1px solid var(--accent, #2d5f4e); }
      </style>
      <span class="badge badge--${variant}" role="status" aria-label="${label}">
        ${label}
      </span>
    `;
  }
}

customElements.define('folio-badge', FolioBadge);


// Book cover Html generation 
// ========================================================================================================================

function bookCoverHTML(book) {
  const num = book.id.replace('b', '').padStart(2, '0');
  return `
    <div class="cover" style="--cv-bg:${book.color};--cv-fg:${book.accent}">
      <div class="cover-tag">№ ${num}</div>
      <div>
        <div class="cover-title">${book.title}</div>
        <div style="height:8px"></div>
        <div class="cover-author">${book.author}</div>
      </div>
      <div class="cover-foot">
        <span class="cover-tag">${book.category}</span>
      </div>
    </div>
  `;
}


// Theme toggle - light -> dark -> midnight -> light
// ========================================================================================================================

const THEME_CYCLE = ['light', 'dark', 'midnight'];


const THEME_ICONS = {
  light: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`,
  dark: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  midnight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="3.5" r="1.5" fill="currentColor" stroke="none"/><path d="M12 5.5C11.8 9 11.4 12 11 15"/><path d="M11.5 8.5L7 5.5"/><path d="M11.5 8.5L17 11"/><path d="M11 15L8.5 21"/><path d="M11 15L14 21"/></svg>`,
};

const THEME_LABELS = {
  light: 'Váltás sötét módra',
  dark: 'Váltás éjféli módra',
  midnight: 'Váltás világos módra',
};

function getCurrentTheme() {
  return document.documentElement.dataset.theme || 'light';
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.innerHTML = THEME_ICONS[theme] ?? THEME_ICONS.light;
  const label = THEME_LABELS[theme] ?? 'Téma váltása';
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('folio-theme', theme);
  updateThemeIcon(theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem('folio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
}

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const idx = THEME_CYCLE.indexOf(getCurrentTheme());
  applyTheme(THEME_CYCLE[(idx + 1) % THEME_CYCLE.length]);
});


//Book modal
// ========================================================================================================================

const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalCover = document.getElementById('modal-cover');
const modalInfo = document.getElementById('modal-info');

function openModal(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book || !modalOverlay) return;

  modalCover.innerHTML = bookCoverHTML(book);

  modalInfo.innerHTML = `
    <folio-badge label="${book.category}" variant="default"></folio-badge>
    <h2 class="modal-title">${book.title}</h2>
    <p class="modal-author" style="color:var(--ink-3);font-size:17px;margin-bottom:16px">${book.author}</p>
    <p class="modal-blurb">${book.blurb}</p>
    <div class="modal-stats">
      <div><div class="num">${book.pages}</div><div class="lbl">Oldal</div></div>
      <div><div class="num">${book.rating}</div><div class="lbl">Értékelés</div></div>
      <div><div class="num">${book.year}</div><div class="lbl">Megjelenés</div></div>
    </div>
  `;

  modalOverlay.classList.add('is-open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

function closeModal() {
  modalOverlay?.classList.remove('is-open');
  modalOverlay?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose?.addEventListener('click', closeModal);

modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});


// Book card click (open modal)
// ========================================================================================================================

function attachBookClicks(container) {
  container?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-book-id]');
    if (!card) return;
    openModal(card.dataset.bookId);
  });

  container?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-book-id]');
      if (card) {
        e.preventDefault();
        openModal(card.dataset.bookId);
      }
    }
  });
}

attachBookClicks(document.getElementById('weekly-grid'));
attachBookClicks(document.querySelector('#arrivals .grid-books'));
attachBookClicks(document.querySelector('.hero-collage'));
attachBookClicks(document.getElementById('featured'));



// Category filter
// ========================================================================================================================

document.querySelectorAll('.cat-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const cat = pill.dataset.cat;

    document.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');

    const cards = [...document.querySelectorAll('#weekly-grid .book-card')];
    const toHide = cards.filter((c) => c.style.display !== 'none' && (cat !== 'All' && c.dataset.category !== cat));
    const toShow = cards.filter((c) => cat === 'All' || c.dataset.category === cat);

  
    const exits = toHide.map((card) =>
      card.animate(
        [
          { opacity: 1, transform: 'scale(1) translateY(0)' },
          { opacity: 0, transform: 'scale(0.92) translateY(8px)' },
        ],
        { duration: 150, easing: 'ease', fill: 'forwards' }
      ).finished
    );

    Promise.all(exits).then(() => {
      toHide.forEach((card) => {
        card.style.display = 'none';
        card.getAnimations().forEach((a) => a.cancel());
      });



      toShow.forEach((card, i) => {
        card.style.display = '';
        card.animate(
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 280,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            fill: 'backwards',
            delay: i * 50,
          }
        );
      });
    });
  });
});



// Navigation scroll
// ========================================================================================================================

document.querySelectorAll('[data-section]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sectionId = btn.dataset.section;
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Dropdown aktív állapot
    document.querySelectorAll('.nav-dropdown-item[data-section]').forEach((b) => b.classList.remove('active'));
    document.querySelector(`.nav-dropdown-item[data-section="${sectionId}"]`)?.classList.add('active');
  });
});


// scrollspy
// ========================================================================================================================
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-dropdown-item[data-section]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.section === entry.target.id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((s) => observer.observe(s));
}


// scroll reveal
// ========================================================================================================================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}


// search and autocomplete
// ========================================================================================================================

const searchInput = document.getElementById('search-input');
const autocomplete = document.getElementById('autocomplete');

function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<em>$1</em>');
}

function renderAutocomplete(query) {
  if (!query || query.length < 2) {
    autocomplete.style.display = 'none';
    return;
  }

  const q = query.toLowerCase();
  const results = BOOKS.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
  ).slice(0, 10);

  if (!results.length) {
    autocomplete.style.display = 'none';
    return;
  }

  const num = (id) => id.replace('b', '').padStart(2, '0');

  autocomplete.innerHTML = `
    <div class="ac-section">Könyvek (${results.length})</div>
    ${results
      .map(
        (b) => `
      <div class="ac-item" data-book-id="${b.id}" role="option" tabindex="0">
        <div class="ac-mini cover" style="--cv-bg:${b.color};--cv-fg:${b.accent};padding:4px 6px;font-size:8px">
          <div style="font-size:8px;opacity:.7">№ ${num(b.id)}</div>
          <div style="font-size:9px;font-weight:600;line-height:1.2">${b.title}</div>
        </div>
        <div>
          <div class="ac-title">${highlightMatch(b.title, query)}</div>
          <div class="ac-meta">${highlightMatch(b.author, query)}</div>
        </div>
        <span class="ac-cat">${b.category}</span>
      </div>
    `
      )
      .join('')}
  `;

  autocomplete.style.display = 'block';


  autocomplete.querySelectorAll('.ac-item').forEach((item) => {
    item.addEventListener('click', () => {
      openModal(item.dataset.bookId);
      searchInput.value = '';
      autocomplete.style.display = 'none';
    });
  });
}

searchInput?.addEventListener('input', (e) => renderAutocomplete(e.target.value.trim()));

searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    autocomplete.style.display = 'none';
    searchInput.value = '';
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#search-wrap')) {
    autocomplete.style.display = 'none';
  }
});


// Cmd/Ctrl + K
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    searchInput?.focus();
  }
});



// Navigation dropdown
// ========================================================================================================================

function initNavDropdown() {
  const btn = document.getElementById('nav-menu-btn');
  const dropdown = document.getElementById('nav-dropdown');
  const wrap = document.getElementById('nav-menu-wrap');
  if (!btn || !dropdown || !wrap) return;

  function openDropdown() {
    dropdown.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    dropdown.setAttribute('aria-hidden', 'false');
  }

  function closeDropdown() {
    dropdown.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    dropdown.setAttribute('aria-hidden', 'true');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.contains('is-open') ? closeDropdown() : openDropdown();
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) closeDropdown();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdown();
  });

  window.addEventListener('scroll', () => {
    if (dropdown.classList.contains('is-open')) closeDropdown();
  }, { passive: true });

  dropdown.querySelectorAll('.nav-dropdown-item').forEach((item) => {
    item.addEventListener('click', closeDropdown);
  });
}


// Mobil search
// ========================================================================================================================
function initMobileSearch() {
  const toggle = document.getElementById('nav-search-toggle');
  const closeBtn = document.getElementById('nav-search-close');
  const navInner = document.querySelector('.nav-inner');
  const input = document.getElementById('search-input');
  const ac = document.getElementById('autocomplete');
  if (!toggle || !navInner || !input) return;

  function openSearch() {
    navInner.classList.add('search-active');
    setTimeout(() => input.focus(), 290);
  }

  function closeSearch() {
    navInner.classList.remove('search-active');
    input.value = '';
    if (ac) ac.style.display = 'none';
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    openSearch();
  });

  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navInner.classList.contains('search-active')) {
      closeSearch();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      navInner.classList.contains('search-active') &&
      !e.target.closest('.nav-center') &&
      !e.target.closest('#nav-search-toggle')
    ) {
      closeSearch();
    }
  });
}


// scroll progress bar
// ========================================================================================================================
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// nav scroll
// ========================================================================================================================
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let lastY = window.scrollY;
  let ticking = false;

  function update() {
    const currentY = window.scrollY;

    nav.classList.toggle('scrolled', currentY > 10);

    if (currentY < 80) {
      nav.classList.remove('nav--hidden');
    } else if (currentY > lastY) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }

    lastY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  update();
}


// hero stagger
// ========================================================================================================================
function initHeroStagger() {
  const content = document.querySelector('.hero-content');
  if (!content) return;
  requestAnimationFrame(() => content.classList.add('is-loaded'));
}


// cursor effect
// ========================================================================================================================
function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  document.body.appendChild(glow);

  let raf = null;
  let tx = 0;
  let ty = 0;

  document.addEventListener(
    'mousemove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          glow.style.left = `${tx}px`;
          glow.style.top = `${ty}px`;
          glow.style.opacity = '1';
          raf = null;
        });
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
}



// hero collage
// ========================================================================================================================
function initParallax() {
  const floats = [...document.querySelectorAll('.hero-collage .float')];
  if (!floats.length) return;

  const BASE_ROTATIONS = [-8, 6, 4, -5];
  const SPEEDS = [0.05, -0.04, 0.06, -0.03];
  let ticking = false;

  function update() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      floats.forEach((el, i) => {
        const offset = scrollY * (SPEEDS[i] ?? 0.04);
        const rot = BASE_ROTATIONS[i] ?? 0;
        el.style.transform = `translateY(${offset}px) rotate(${rot}deg)`;
      });
      ticking = false;
    });
  }

  window.addEventListener('scroll', update, { passive: true });
}


// 3D - book card
// ========================================================================================================================
function init3DTilt() {
  document.querySelectorAll('.book-card').forEach((card) => {
    const cover = card.querySelector('.cover-wrap');
    if (!cover) return;

    const coverEl = card.querySelector('.cover');
    if (coverEl) {
      const bg = coverEl.style.getPropertyValue('--cv-bg');
      if (bg) cover.style.setProperty('--cv-bg', bg);
    }

    card.addEventListener(
      'mousemove',
      (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        cover.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) scale(1.04)`;
        cover.style.transition = 'transform 80ms ease';
      },
      { passive: true }
    );

    card.addEventListener('mouseleave', () => {
      cover.style.transform = '';
      cover.style.transition = 'transform 300ms ease, box-shadow 300ms ease';
    });
  });
}


// Fature stats
// ========================================================================================================================
function initCountUp() {
  const stats = document.querySelectorAll('.feature-stat .num');
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.textContent.trim();
        const isSuffix = raw.endsWith('k');
        const isFloat = raw.replace('k', '').includes('.');
        const num = parseFloat(raw);
        if (isNaN(num)) return;
        observer.unobserve(el);

        const duration = 1100;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = num * eased;

          if (isSuffix && isFloat) {
            el.textContent = current.toFixed(1) + 'k';
          } else if (isFloat) {
            el.textContent = current.toFixed(1);
          } else {
            el.textContent = Math.round(current).toString();
          }

          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 }
  );

  stats.forEach((el) => observer.observe(el));
}


// Magnetic button effect
// ========================================================================================================================
function initMagneticBtn() {
  document.querySelectorAll('.btn-primary').forEach((btn) => {
    btn.addEventListener(
      'mousemove',
      (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px) translateY(-1px)`;
      },
      { passive: true }
    );

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}


// Init
// ========================================================================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavDropdown();
  initMobileSearch();
  initScrollProgress();
  initNavScroll();
  initHeroStagger();
  initCursorGlow();
  initParallax();
  init3DTilt();
  initCountUp();
  initMagneticBtn();
  initScrollReveal();
  initScrollSpy();
});
