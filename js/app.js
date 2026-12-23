/* Builds the pages from content.js. You don't need to edit this for normal changes. */
{
const S = window.SITE, $ = id => document.getElementById(id);

if (!S) {
  $('pages').innerHTML = '<p class="warn">content.js has a typo, so the site can’t load. Look for a missing quote or comma near your last change.</p>';
} else {
  /* ---------- helpers ---------- */
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const rich = t => esc(t).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\n/g, '<br>');
  const paras = list => (list || []).map(t => `<p>${rich(t)}</p>`).join('');
  const photo = (src, kind, alt = '') => src ? `<img class="photo ${kind}" src="${esc(src)}" alt="${esc(alt)}">` : '';
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const title = t => `<h1 class="title">${esc(t)}</h1>`;
  const menuName = page => (S.menu.find(m => m.page === page) || {}).name || page;

  /* ---------- projects: cards and write-ups ---------- */
  const groups = S.projects.groups || [{ heading: '', list: S.projects.list || [] }];
  const all = groups.flatMap(g => g.list);
  const used = new Set();
  for (const p of all) {
    const base = 'project-' + (slug(p.title) || 'untitled');
    let id = base, n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id); p.id = id;
  }
  const card = p => {
    const to = p.boxes && p.boxes.length ? '#' + p.id : p.link, tag = to ? 'a' : 'div';
    return `<${tag} class="card"${to ? ` href="${esc(to)}"` : ''}>${photo(p.photo, 'p-card')}
      <h3>${esc(p.title)}</h3>${p.date ? `<span class="date">${esc(p.date)}</span>` : ''}<p>${esc(p.summary || p.text)}</p></${tag}>`;
  };
  const video = url => {
    const id = (String(url).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1];
    return id ? `<iframe class="video" src="https://www.youtube.com/embed/${id}" title="Project video" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <p class="caption"><a href="https://www.youtube.com/watch?v=${id}">Watch on YouTube</a></p>` : '';
  };
  const box = b => `<section class="box ${b.photo ? 'has-photo' : ''}">
    ${b.photo ? `<figure>${photo(b.photo, 'p-box', b.caption || b.heading)}${b.caption ? `<figcaption class="caption">${esc(b.caption)}</figcaption>` : ''}</figure>` : ''}
    <div>${b.heading ? `<h2>${esc(b.heading)}</h2>` : ''}${paras(b.text)}</div>${b.video ? `<div class="full">${video(b.video)}</div>` : ''}</section>`;

  /* ---------- pages ---------- */
  const pages = {
    home() {
      const h = S.home;
      return `<div class="home"><div>
        <h1 class="site">${esc(S.bigHeading)}</h1>
        ${h.shopText ? `<h2><a href="${esc(h.shopLink)}">${esc(h.shopText)}</a></h2>` : ''}
        ${h.heading ? `<h2>${esc(h.heading)}</h2>` : ''}
        ${paras(h.text)}
        ${h.warning ? `<p class="warn">${rich(h.warning)}</p>` : ''}
        </div>${photo(h.photo, 'p-home', S.ownerName)}</div><hr class="end">
        ${S.projects.showOnHome ? `<h2>LATEST PROJECTS</h2><div class="grid">${all.slice(0, S.projects.showOnHome).map(card).join('')}</div><p><a href="#projects">All projects</a></p>` : ''}`;
    },
    'about-me'() {
      const a = S.about;
      const block = s => {
        const words = `<div><h2>${esc(s.heading)}</h2>${paras(s.text)}</div>`;
        const kind = ['round', 'tall', 'wide'].includes(s.photoStyle) ? s.photoStyle : 'wide';
        const pic = photo(s.photo, kind, s.heading);
        return `<div class="two ${pic ? 'two-' + kind : ''}">${kind === 'round' ? pic + words : words + pic}</div>`;
      };
      return `${title(menuName('about-me'))}
        <h2 class="name">${esc(S.ownerName)}</h2><h3>${esc(a.tagline)}</h3><hr>
        <div class="two ${a.photo ? 'two-intro' : ''}"><div>${paras(a.text)}</div>${photo(a.photo, 'p-intro', S.ownerName)}</div>
        ${a.sections.map(block).join('')}`;
    },
    faq() {
      return `${title(menuName('faq'))}
        <h2 class="name">${esc(S.faq.heading)}</h2><h3>${esc(S.faq.note)}</h3><hr>
        ${S.faq.topics.map(t => `<div class="faq"><a href="#${slug(t.name)}">${esc(t.name)}</a>${photo(t.photo, 'p-faq', t.name)}</div><hr>`).join('')}`;
    },
    projects() {
      return `${title(menuName('projects'))}${S.projects.intro ? `<p class="intro">${rich(S.projects.intro)}</p>` : ''}
        ${groups.map(g => `${g.heading ? `<h2>${esc(g.heading)}</h2>` : ''}<div class="grid">${g.list.map(card).join('')}</div>`).join('')}`;
    },
    'contact-me'() {
      return title(menuName('contact-me')) + S.contact.map(c => `<div class="contact">${paras(c.text)}${photo(c.photo, 'mail')}</div>`).join('');
    }
  };
  for (const t of S.faq.topics) pages[slug(t.name)] = () => `${title(t.name)}
    ${t.questions.map(q => `<h2>${esc(q.question)}</h2><p>${rich(q.answer)}</p>`).join('')}<hr><p><a href="#faq">Back to ${esc(menuName('faq'))}</a></p>`;

  all.forEach((p, i) => {
    if (!p.boxes || !p.boxes.length) return;
    const near = (q, word) => q && q.boxes && q.boxes.length ? `<a href="#${q.id}">${word}: ${esc(q.title)}</a>` : '<span></span>';
    pages[p.id] = () => `<article class="writeup">
      <header class="box top"><h1>${esc(p.title)}</h1><p>${esc([p.date, p.summary].filter(Boolean).join('. '))}</p><p><a href="#projects">Back to all projects</a></p></header>
      ${p.boxes.map(box).join('')}
      ${(p.links || []).length ? `<p class="files">${p.links.map(l => `<a class="btn" href="${esc(l.link)}">${esc(l.name)}</a>`).join('')}</p>` : ''}
      <div class="next">${near(all[i - 1], 'Previous')}${near(all[i + 1], 'Next')}</div></article>`;
  });

  /* ---------- header, footer, colours ---------- */
  document.title = S.ownerName;
  for (const [k, v] of Object.entries(S.colors || {})) document.documentElement.style.setProperty('--' + k, v);
  $('logo').textContent = S.logo;
  $('social').innerHTML = S.social.map(s => `<li><a href="${esc(s.link)}" aria-label="${esc(s.name)}"><i class="fa fa-${esc(s.icon)}"></i></a></li>`).join('');
  $('nav').innerHTML = S.menu.map(m => `<a href="${esc(m.link || '#' + m.page)}">${esc(m.name)}</a>`).join('');
  $('footer').innerHTML = `<p>© ${esc(S.year)} <a href="#about-me">${esc(S.ownerName)}</a></p><div>${S.footer.map(f => `<span>${rich(f)}</span>`).join('')}</div>`;

  /* ---------- show the page named in the address, e.g. #projects ---------- */
  let current = null;
  const spots = {};                       // remembers how far down each page you were
  addEventListener('scroll', () => { if (current) spots[current] = scrollY; }, { passive: true });
  const show = () => {
    const h = location.hash.slice(1), page = Object.hasOwn(pages, h) ? h : 'home';
    const goingBack = used.has(current) && (page === 'projects' || page === 'home');
    const y = goingBack ? spots[page] || 0 : 0;
    current = null;
    $('pages').innerHTML = pages[page]();
    $('pages').classList.remove('fade'); void $('pages').offsetWidth; $('pages').classList.add('fade');
    for (const img of $('pages').querySelectorAll('img')) img.onerror = () => {
      const b = document.createElement('div');
      b.className = img.className + ' missing';
      b.textContent = 'Photo not found: ' + img.getAttribute('src');
      img.replaceWith(b);
    };
    const parent = S.faq.topics.some(t => slug(t.name) === page) ? 'faq' : used.has(page) ? 'projects' : page;
    for (const a of $('nav').children) a.classList.toggle('on', a.hash.slice(1) === parent);
    $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false);
    scrollTo(0, y); current = page;
    document.title = used.has(page) ? `${all.find(p => p.id === page).title} | ${S.ownerName}` : S.ownerName;
  };
  addEventListener('hashchange', show); show();
  $('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
}
}
