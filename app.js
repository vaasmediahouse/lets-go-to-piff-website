/* Let's Go To PIFF — site behaviour */
{
  /* Enquiries go to this address. */
  const CONTACT_EMAIL = 'info@vaasmediahouse.com';

  /* The form sends itself by email through FormSubmit (formsubmit.co), a
     free relay that needs no account. The very first enquiry makes it email
     CONTACT_EMAIL an "Activate form" link: click it once and every enquiry
     after that arrives on its own. A claude.ai page isn't allowed to reach
     outside services, so there (and whenever sending fails) the form falls
     back to opening the visitor's email app with the enquiry written out. */
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

  const TRAILER_ID = 'xnXq29-VOew';

  const $ = (s) => document.querySelector(s);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header: turns solid once the hero is scrolled past ---------- */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('solid', window.scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Slide-in menu ---------- */
  const menu = $('#menu');
  const menuBtn = $('#menuBtn');
  const menuClose = $('#menuClose');
  const behind = [top, $('#main'), $('#footer')];
  let lastFocus = null;

  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('locked', open);
    behind.forEach((el) => { if (el) el.inert = open; });
    if (open) {
      lastFocus = document.activeElement;
      menuClose.focus({ preventScroll: true });
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  };

  menuBtn.addEventListener('click', () => setMenu(true));
  menuClose.addEventListener('click', () => setMenu(false));
  $('#menuShade').addEventListener('click', () => setMenu(false));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
  });

  /* Highlight the section in view inside the menu */
  const menuLinks = Array.from(menu.querySelectorAll('.menu-list a'));
  const sections = menuLinks
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        menuLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === id));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Trailer: embed in place when the page is hosted normally ---------- */
  const play = $('#trailerPlay');
  play?.addEventListener('click', (e) => {
    // Opened from disk or inside another page's frame: let the link open YouTube.
    if (window.location.protocol === 'file:' || window.top !== window.self) return;
    e.preventDefault();
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${TRAILER_ID}?autoplay=1&rel=0`;
    iframe.title = "Let's Go To PIFF — Official trailer";
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    play.replaceWith(iframe);
  });

  /* ---------- Ensemble carousel ---------- */
  const track = $('#track');
  const prev = $('#prev');
  const next = $('#next');
  const arrows = $('#arrows');

  const step = (dir) => {
    const card = track.querySelector('.card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: dir * (card.offsetWidth + gap),
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
    });
  };

  const syncArrows = () => {
    const max = track.scrollWidth - track.clientWidth;
    arrows.hidden = max <= 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  track.addEventListener('scroll', syncArrows, { passive: true });
  addEventListener('resize', syncArrows);
  syncArrows();

  /* ---------- Contact form ---------- */
  const form = $('#contactForm');
  const status = $('#contactStatus');
  const sendBtn = $('#sendBtn');
  const mailActions = $('#mailActions');
  const mailLink = $('#mailLink');
  const copyBtn = $('#copyBtn');
  let mailText = '';

  function compose(data) {
    const get = (k) => String(data.get(k) || '').trim();
    const subject = `Let's Go To PIFF: ${get('interestArea')} enquiry from ${get('name')}`;
    const body = [
      'Hello Vaas Media House,',
      '',
      "I'd like to start a conversation about Let's Go To PIFF.",
      '',
      `Name: ${get('name')}`,
      `Organization: ${get('organization')}`,
      `Email: ${get('email')}`,
      `Interest area: ${get('interestArea')}`,
    ].join('\r\n');
    return { subject, body };
  }

  form.addEventListener('input', () => {
    mailActions.hidden = true;
    status.textContent = '';
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mailText);
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = `Copy failed: write to ${CONTACT_EMAIL}`;
    }
    setTimeout(() => { copyBtn.textContent = 'Copy message'; }, 2500);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const area = String(data.get('interestArea') || '').trim();

    if (FORM_ENDPOINT) {
      sendBtn.disabled = true;
      mailActions.hidden = true;
      status.textContent = 'Sending…';
      try {
        data.append('_subject', `Let's Go To PIFF: ${area} enquiry from ${name}`);
        data.append('_template', 'table');
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });
        const reply = await res.json().catch(() => ({}));
        if (!res.ok || String(reply.success) === 'false') throw new Error(String(res.status));
        status.textContent = `Thank you, ${name}. Your ${area} enquiry has been sent to Vaas Media House. We'll be in touch.`;
        form.reset();
        return;
      } catch {
        /* Not sent: hand the enquiry to the visitor's email app instead. */
      } finally {
        sendBtn.disabled = false;
      }
    }

    const { subject, body } = compose(data);
    mailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    mailText = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body.replace(/\r\n/g, '\n')}`;
    mailActions.hidden = false;
    status.textContent = `Thank you, ${name}. Your email app should now open with your enquiry addressed to ${CONTACT_EMAIL}. Press send there to deliver it. If it didn't open, use a button below.`;
    try { mailLink.click(); } catch {}
  });
}
