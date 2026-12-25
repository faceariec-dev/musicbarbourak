// Music Bar Bourák – interakce na stránce (bez knihoven).

function initMobileMenu() {
  const btn = document.getElementById('hamburgerBtn');
  const icon = document.getElementById('hamburgerIcon');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !icon || !menu) return;

  const setOpen = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
    icon.textContent = open ? '✕' : '☰';
  };

  btn.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
}

function initActiveNav() {
  const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a, .mobile-menu a')].filter((l) => l.hash);
  if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = '#' + entry.target.id;
        links.forEach((l) => l.classList.toggle('is-active', l.hash === hash));
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  );
  sections.forEach((s) => observer.observe(s));
}

function initEventsCarousel() {
  const viewport = document.getElementById('eventsViewport');
  const prevBtn = document.getElementById('eventsPrev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('eventsNext') as HTMLButtonElement | null;
  if (!viewport || !prevBtn || !nextBtn) return;

  // Akce s datem, které skončily po posledním sestavení webu, schovat.
  const today = new Date().toLocaleDateString('sv-SE');
  viewport.querySelectorAll<HTMLElement>('[data-until]').forEach((card) => {
    if ((card.dataset.until ?? '') < today) card.remove();
  });

  const cardStep = () => {
    const card = viewport.querySelector('.event-card');
    if (!card) return 300;
    const gap = parseFloat(getComputedStyle(viewport).columnGap) || 18;
    return card.getBoundingClientRect().width + gap;
  };
  const updateButtons = () => {
    const max = viewport.scrollWidth - viewport.clientWidth - 2;
    prevBtn.disabled = viewport.scrollLeft <= 0;
    nextBtn.disabled = viewport.scrollLeft >= max;
  };

  prevBtn.addEventListener('click', () => viewport.scrollBy({ left: -cardStep(), behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => viewport.scrollBy({ left: cardStep(), behavior: 'smooth' }));
  viewport.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();

  // Tažení myší na desktopu (dotykové posouvání funguje samo)
  let isDown = false;
  let startX = 0;
  let startScroll = 0;
  let dragged = false;
  viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    startScroll = viewport.scrollLeft;
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 4) dragged = true;
    viewport.scrollLeft = startScroll - delta;
  });
  const endDrag = () => (isDown = false);
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('pointerleave', endDrag);
  viewport.addEventListener(
    'click',
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}

// Akce a novinky, které skončily po posledním sestavení webu, schovat
// a u nejbližší akce doplnit „Dnes“ / „Zítra“.
const isoDen = (d: Date) => d.toLocaleDateString('sv-SE');
const zitraIso = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return isoDen(d);
};

// Rum týdne: ukázat akční rum, který platí dnes (web se mezi akcemi nemusí znovu sestavit)
function initRumTydne() {
  const box = document.getElementById('rumTydne');
  if (!box) return;
  const today = isoDen(new Date());
  let ukazano = false;
  box.querySelectorAll<HTMLElement>('.rum-tydne__karta').forEach((el) => {
    const plati = !ukazano && (el.dataset.od ?? '') <= today && (!el.dataset.until || el.dataset.until >= today);
    el.hidden = !plati;
    if (plati) ukazano = true;
  });
  const bez = document.getElementById('rumBezAkce');
  if (bez) bez.hidden = ukazano;
}

function initAkceList() {
  const today = isoDen(new Date());
  document.querySelectorAll<HTMLElement>('#akceList [data-until], #heroNews [data-until], #kvizSpecialy [data-until], .bar-novinka[data-until], #winter-rum-club[data-until]').forEach((el) => {
    if ((el.dataset.until ?? '') < today) el.remove();
  });
  // Odehrané koncerty do archivu
  const archiv = document.getElementById('archiv');
  if (archiv) {
    archiv.querySelectorAll<HTMLElement>('[data-po]').forEach((el) => {
      el.hidden = (el.dataset.po ?? '') >= today;
    });
    archiv.hidden = !archiv.querySelector('[data-po]:not([hidden])');
  }
  const probehle = document.getElementById('kvizProbehle');
  if (probehle) {
    probehle.querySelectorAll<HTMLElement>('[data-po]').forEach((el) => {
      el.hidden = (el.dataset.po ?? '') >= today;
    });
    probehle.hidden = !probehle.querySelector('[data-po]:not([hidden])');
  }
  const specialy = document.querySelector<HTMLElement>('#kvizSpecialy .kviz-specialy__list');
  if (specialy) specialy.hidden = !specialy.querySelector('[data-until]');
  const list = document.getElementById('akceList');
  const empty = document.getElementById('akceEmpty');
  if (list && empty) empty.hidden = list.querySelector('[data-until]') !== null;

  const zitra = zitraIso();
  document.querySelectorAll<HTMLElement>('[data-kdy]').forEach((el) => {
    const kdy = el.dataset.kdy === today ? 'Dnes' : el.dataset.kdy === zitra ? 'Už zítra' : '';
    if (!kdy) return;
    if (el.classList.contains('hero-news__label')) {
      el.textContent = kdy + (el.textContent?.includes('·') ? ' ·' + el.textContent.split('·').slice(1).join('·') : '');
      el.classList.add('is-brzy');
    } else {
      el.textContent = kdy;
      el.hidden = false;
    }
  });

  // Úvod: ukázat dvě nejbližší akce, které ještě neskončily; první je velká
  const news = document.getElementById('heroNews');
  // (stejná akce s více termíny se v úvodu ukáže jen jednou, s nejbližším datem)
  const videne = new Set<string>();
  let n = 0;
  news?.querySelectorAll<HTMLElement>('.hero-news__item').forEach((el) => {
    const nazev = el.querySelector('.hero-news__title')?.textContent ?? '';
    const ukazat = n < 2 && !videne.has(nazev);
    videne.add(nazev);
    el.hidden = !ukazat;
    el.classList.toggle('hero-news__item--velka', ukazat && n === 0);
    if (ukazat) n++;
  });
  // Když už v úvodu nic aktuálního není, vrátit fotky
  if (news && !news.querySelector('.hero-news__item')) {
    news.remove();
    const photos = document.getElementById('heroPhotos');
    if (photos) photos.hidden = false;
  }
}

// Dnešní den v otevírací době + „Dnes otevřeno do…“ v úvodu
function initOpeningHours() {
  const rows = [...document.querySelectorAll<HTMLElement>('.hours-list__row')];
  if (!rows.length) return;
  const now = new Date();
  const day = now.getDay(); // 0 = neděle
  const todayRow = rows.find((r) => r.dataset.day === String(day));
  todayRow?.classList.add('is-today');
  // Co se dnes děje: pravidelný program (data-dny) a akce s dnešním datem
  const dnes = now.toLocaleDateString('sv-SE');
  const pravidelne = [...document.querySelectorAll<HTMLElement>('[data-dny]')].filter((el) =>
    (el.dataset.dny ?? '').split(' ').includes(String(day)),
  );
  pravidelne.forEach((el) => el.classList.add('is-today'));
  const akce = [...document.querySelectorAll<HTMLElement>('[data-akce-datum]')];
  const popis = (t: HTMLElement) => `${t.dataset.nazev}${t.dataset.cas ? ` od ${t.dataset.cas}` : ''}`;
  const dnesAkce = akce.filter((t) => t.dataset.akceDatum === dnes).map(popis);
  const zitra = zitraIso();
  const zitraAkce = akce.filter((t) => t.dataset.akceDatum === zitra).map(popis);
  const zitraText = zitraAkce.length ? `Zítra: ${zitraAkce.join(', ')}` : '';

  // Mimořádné zavření (svátky): skončená upozornění schovat, dnešní přebíjí běžnou otevírací dobu
  const vyjimky = [...document.querySelectorAll<HTMLElement>('[data-zavreno-od]')];
  vyjimky.forEach((el) => { if ((el.dataset.zavrenoDo ?? '') < dnes) el.remove(); });
  const dnesZavreno = vyjimky.find((el) => (el.dataset.zavrenoOd ?? '') <= dnes && dnes <= (el.dataset.zavrenoDo ?? ''));
  if (dnesZavreno && todayRow?.lastElementChild) todayRow.lastElementChild.textContent = 'zavřeno';

  if (!todayRow) return;
  const text = todayRow.lastElementChild?.textContent ?? '';
  const closed = !!dnesZavreno || (text === 'zavřeno' && dnesAkce.length === 0);
  const duvod = dnesZavreno?.dataset.duvod ? ` (${dnesZavreno.dataset.duvod})` : '';
  const program = [...pravidelne.map((el) => el.querySelector('.tydne__nazev')?.textContent), ...dnesAkce].filter(Boolean).join(', ');

  const out = document.getElementById('openToday');
  if (out) {
    const dnesText = closed
      ? `Dnes máme <strong>zavřeno</strong>${duvod}.`
      : text === 'zavřeno'
        ? `Dnes: <strong>${program}</strong>`
        : `Dnes otevřeno: <strong class="is-open">${text}</strong>${program ? ` · <strong>${program}</strong>` : ''}`;
    out.innerHTML = dnesText + (zitraText ? ` <span class="h-hero__zitra">${zitraText.replace('Zítra: ', 'Zítra: <strong>')}</strong></span>` : '');
    out.hidden = false;
  }
  const bar = document.getElementById('infobarToday');
  if (bar) {
    const dnesText = closed
      ? `Dnes máme zavřeno${duvod}`
      : text === 'zavřeno'
        ? `Dnes: <strong>${program}</strong>`
        : `Dnes otevřeno <strong>${text}</strong>${program ? ` · ${program}` : ''}`;
    bar.innerHTML = zitraText
      ? `<a href="#program" class="infobar__akce"><strong>${zitraText}</strong></a> · ${dnesText}`
      : dnesText;
  }
}

// Poptávka akce → předvyplněný e-mail (zatím bez serveru)
function initReservationForm() {
  const form = document.getElementById('rezervaceForm') as HTMLFormElement | null;
  const error = document.getElementById('rezervaceError');
  if (!form || !error) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll<HTMLInputElement>('input[required]')];
    let ok = true;
    fields.forEach((f) => {
      const valid = f.value.trim() !== '' && f.checkValidity();
      f.setAttribute('aria-invalid', String(!valid));
      if (!valid) ok = false;
    });
    error.hidden = ok;
    if (!ok) {
      fields.find((f) => f.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }

    const d = new FormData(form);
    const datum = new Date(String(d.get('datum')) + 'T12:00:00').toLocaleDateString('cs-CZ');
    const subject = `Rezervace: ${d.get('typ')} ${datum}, ${d.get('osob')} os.`;
    const body = [
      `Jméno: ${d.get('jmeno')}`,
      `Telefon: ${d.get('telefon')}`,
      `Datum: ${datum}`,
      `Počet osob: ${d.get('osob')}`,
      `Typ akce: ${d.get('typ')}`,
      '',
      String(d.get('zprava') ?? ''),
    ].join('\n');
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

function initPrint() {
  document.getElementById('printBtn')?.addEventListener('click', () => window.print());
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const show = (el: Element) => el.classList.add('is-visible');
  if (!('IntersectionObserver' in window)) return items.forEach(show);

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px 120px 0px' },
  );
  items.forEach((el) => observer.observe(el));

  // Pojistka: při rychlém skrolování nic nesmí zůstat neviditelné.
  window.addEventListener('load', () => setTimeout(() => document.querySelectorAll('.reveal:not(.is-visible)').forEach(show), 1500));
}

// Zvětšení fotek a plakátů přímo na stránce: klik zvětší, další klik (nebo Esc) zmenší
function initZoom() {
  let overlay: HTMLDivElement | null = null;
  let posledni: HTMLElement | null = null;
  const zavrit = () => {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.classList.remove('zoom-otevreno');
    const o = overlay;
    overlay = null;
    setTimeout(() => o.remove(), 200);
    posledni?.focus({ preventScroll: true });
  };
  const otevrit = (el: HTMLElement) => {
    posledni = el;
    overlay = document.createElement('div');
    overlay.className = 'zoom';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', el.dataset.zoomPopis ?? 'Fotka');
    const img = document.createElement('img');
    img.src = el.dataset.zoom!;
    img.alt = el.dataset.zoomPopis ?? '';
    overlay.append(img);
    if (el.dataset.zoomPopis) {
      const p = document.createElement('p');
      p.textContent = el.dataset.zoomPopis;
      overlay.append(p);
    }
    overlay.tabIndex = -1;
    overlay.addEventListener('click', zavrit);
    document.body.append(overlay);
    document.body.classList.add('zoom-otevreno');
    requestAnimationFrame(() => overlay?.classList.add('is-open'));
    overlay.focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    const t = e.target;
    const el = t instanceof Element ? t.closest<HTMLElement>('[data-zoom]') : null;
    if (!el || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    otevrit(el);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') zavrit();
    const t = e.target;
    const el = t instanceof HTMLElement ? t.closest<HTMLElement>('figure[data-zoom]') : null;
    if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); otevrit(el); }
  });
}

// Sezónní výzdoba zmizí po svém datu i bez nového sestavení webu
function initSezona() {
  const d = new Date();
  const dnes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  document.querySelectorAll<HTMLElement>('[data-sezona-do], [data-sezona-od]').forEach((el) => {
    const { sezonaOd, sezonaDo } = el.dataset;
    if (sezonaDo && sezonaDo < dnes) el.remove();
    else if (sezonaOd) el.hidden = sezonaOd > dnes;
  });
}

// Tlačítko „Zpět nahoru“ vpravo dole: objeví se po odrolování o dvě obrazovky
function initToTop() {
  const btn = document.getElementById('toTop');
  if (!btn) return;
  btn.hidden = false;
  const update = () => btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 1.5);
  window.addEventListener('scroll', update, { passive: true });
  update();
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    history.replaceState(null, '', location.pathname + location.search);
  });
}

initSezona();
initToTop();
initZoom();
initMobileMenu();
initActiveNav();
initEventsCarousel();
initAkceList();
initRumTydne();
initOpeningHours();
initReservationForm();
initPrint();
initReveal();
