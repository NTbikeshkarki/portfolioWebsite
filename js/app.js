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
        </div>${photo(h.photo, 'p-home', S.ownerName)}</div><hr class="end">`;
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
      return `${title(menuName('projects'))}<p class="intro">${rich(S.projects.intro)}</p>
        ${S.projects.list.map(p => `<div class="proj">${photo(p.photo, 'round', p.title) || '<span></span>'}<div>
          ${p.link ? `<a class="big" href="${esc(p.link)}">${esc(p.title)}</a>` : `<h3>${esc(p.title)}</h3>`}
          ${p.text ? `<p class="about">${rich(p.text)}</p>` : ''}</div></div>`).join('')}`;
    },
    'contact-me'() {
      return title(menuName('contact-me')) + S.contact.map(c => `<div class="contact">${paras(c.text)}${photo(c.photo, 'mail')}</div>`).join('');
    }
  };
  for (const t of S.faq.topics) pages[slug(t.name)] = () => `${title(t.name)}
    ${t.questions.map(q => `<h2>${esc(q.question)}</h2><p>${rich(q.answer)}</p>`).join('')}<hr><p><a href="#faq">Back to ${esc(menuName('faq'))}</a></p>`;

  /* ---------- header, footer, colours ---------- */
  document.title = S.ownerName;
  for (const [k, v] of Object.entries(S.colors || {})) document.documentElement.style.setProperty('--' + k, v);
  $('logo').textContent = S.logo;
  $('social').innerHTML = S.social.map(s => `<li><a href="${esc(s.link)}" aria-label="${esc(s.name)}"><i class="fa fa-${esc(s.icon)}"></i></a></li>`).join('');
  $('nav').innerHTML = S.menu.map(m => `<a href="#${esc(m.page)}">${esc(m.name)}</a>`).join('');
  $('footer').innerHTML = `<p>© ${esc(S.year)} <a href="#about-me">${esc(S.ownerName)}</a></p><div>${S.footer.map(f => `<span>${rich(f)}</span>`).join('')}</div>`;

  /* ---------- show the page named in the address, e.g. #projects ---------- */
  const show = () => {
    const h = location.hash.slice(1), page = Object.hasOwn(pages, h) ? h : 'home';
    $('pages').innerHTML = pages[page]();
    for (const img of $('pages').querySelectorAll('img')) img.onerror = () => {
      const b = document.createElement('div');
      b.className = img.className + ' missing';
      b.textContent = 'Photo not found: ' + img.getAttribute('src');
      img.replaceWith(b);
    };
    const parent = S.faq.topics.some(t => slug(t.name) === page) ? 'faq' : page;
    for (const a of $('nav').children) a.classList.toggle('on', a.hash.slice(1) === parent);
    $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false); scrollTo(0, 0);
  };
  addEventListener('hashchange', show); show();
  $('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
}
}
