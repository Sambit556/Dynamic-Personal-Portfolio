'use strict';

const CONFIG = window.PORTFOLIO_CONFIG || {};

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(url, allowMailto = true) {
  const raw = String(url ?? '').trim();
  if (!raw) return '#';
  if (/^(\.\/|\/|#)/.test(raw)) return raw;
  try {
    const parsed = new URL(raw, window.location.origin);
    const allowed = allowMailto
      ? ['https:', 'http:', 'mailto:', 'tel:']
      : ['https:', 'http:'];
    return allowed.includes(parsed.protocol) ? parsed.href : '#';
  } catch {
    return '#';
  }
}

function safeEmbedUrl(url) {
  const raw = String(url ?? '').trim();
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' && parsed.hostname === 'www.google.com') {
      return parsed.href;
    }
  } catch {
    // invalid URL
  }
  return '';
}

/*-----------------------------------*\
  #CONTENT PROTECTION & SECURITY
\*-----------------------------------*/

(function initSecurity() {
  const sec = CONFIG.security || {};

  if (sec.protectImages !== false) {
    document.body.classList.add('protect-images');
    document.addEventListener('dragstart', (e) => {
      if (e.target && e.target.tagName === 'IMG') {
        e.preventDefault();
      }
    });
  }

  if (sec.disableRightClick !== false) {
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }

  if (sec.disableDevToolsShortcuts !== false) {
    document.addEventListener('keydown', (e) => {
      const key = (e.key || '').toUpperCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (
        e.key === 'F12' ||
        (ctrlOrMeta && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
        (e.metaKey && e.altKey && (key === 'I' || key === 'J' || key === 'C')) ||
        (ctrlOrMeta && (key === 'U' || key === 'S'))
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  }
})();

/*-----------------------------------*\
  #APPLY META & THEME FROM CONFIG
\*-----------------------------------*/

(function applyMetaAndTheme() {
  const { meta, theme } = CONFIG;

  if (meta) {
    if (meta.title) document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && meta.description) descEl.setAttribute('content', meta.description);
    const favEl = document.querySelector('[data-favicon]');
    if (favEl && meta.favicon) favEl.setAttribute('href', meta.favicon);
  }

  if (theme) {
    const root = document.documentElement.style;
    if (theme.accent) root.setProperty('--accent', theme.accent);
    if (theme.accentStrong) root.setProperty('--accent-strong', theme.accentStrong);
    if (theme.accent && theme.accentStrong) {
      root.setProperty(
        '--accent-gradient',
        `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accentStrong} 100%)`
      );
    }
    if (theme.pageBg) root.setProperty('--bg-page', theme.pageBg);
    if (theme.surfaceElevated) root.setProperty('--bg-surface-elevated', theme.surfaceElevated);
    if (theme.cardRadius) root.setProperty('--radius-md', theme.cardRadius);
  }
})();

/*-----------------------------------*\
  #RENDER SIDEBAR
\*-----------------------------------*/

(function renderSidebar() {
  const sidebarEl = document.querySelector('[data-sidebar]');
  const p = CONFIG.profile;
  if (!sidebarEl || !p) return;

  const fullName = `${p.firstName || ''} ${p.lastName || ''}`.trim();
  const availabilityHtml =
    p.availability && p.availability.show
      ? `<div class="availability-badge">
           <span class="availability-dot" aria-hidden="true"></span>
           <span>${esc(p.availability.text)}</span>
         </div>`
      : '';

  const contactsHtml = (p.contacts || [])
    .map((c) => {
      let valueHtml = `<span class="contact-text">${esc(c.value)}</span>`;
      if (c.href) {
        valueHtml = `<a href="${esc(c.href)}" class="contact-link" data-tooltip="Open ${esc(c.label)}">${esc(c.value)}</a>`;
      } else if (c.datetime) {
        valueHtml = `<time datetime="${esc(c.datetime)}">${esc(c.value)}</time>`;
      }

      const copyBtnHtml = c.copyable
        ? `<button type="button" class="copy-btn" data-copy-value="${esc(c.value)}" data-tooltip="Copy ${esc(c.label)}" aria-label="Copy ${esc(c.label)}">
             <ion-icon name="copy-outline"></ion-icon>
           </button>`
        : '';

      return `
        <li class="contact-item">
          <div class="icon-box">
            <ion-icon name="${esc(c.icon || 'information-circle-outline')}"></ion-icon>
          </div>
          <div class="contact-info">
            <p class="contact-title">${esc(c.label)}</p>
            ${valueHtml}
          </div>
          ${copyBtnHtml}
        </li>`;
    })
    .join('');

  const socialsHtml = (p.socials || [])
    .map((s) => {
      const isExternal = /^https?:\/\//i.test(s.url || '');
      const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `
        <li class="social-item">
          <a href="${esc(s.url)}"${targetAttr} class="social-link" data-tooltip="${esc(s.label)}" aria-label="${esc(s.label)}">
            <ion-icon name="${esc(s.icon || 'link-outline')}"></ion-icon>
          </a>
        </li>`;
    })
    .join('');

  sidebarEl.innerHTML = `
    <div class="sidebar-info">
      <figure class="avatar-box">
        <img src="${esc(p.avatar)}" alt="${esc(fullName)}" width="84" height="84">
      </figure>
      <div class="info-content">
        <h1 class="name" data-copy-name="${esc(fullName)}" data-tooltip="Click to copy name" role="button" tabindex="0">${esc(p.firstName)}<br>${esc(p.lastName)}</h1>
        <p class="title">${esc(p.role)}</p>
        ${availabilityHtml}
      </div>
      <button class="info_more-btn" type="button" data-sidebar-btn aria-expanded="false" aria-label="Toggle contact details">
        <span>Show Contacts</span>
        <ion-icon name="chevron-down"></ion-icon>
      </button>
    </div>
    <div class="sidebar-info_more">
      <div class="separator"></div>
      <ul class="contacts-list">${contactsHtml}</ul>
      <div class="separator"></div>
      <ul class="social-list">${socialsHtml}</ul>
    </div>`;
})();

/*-----------------------------------*\
  #RENDER NAVBAR & DYNAMIC PAGES
\*-----------------------------------*/

(function renderNavbarAndPages() {
  const navList = document.querySelector('[data-nav-list]');
  const pagesRoot = document.querySelector('[data-pages-root]');
  const items = (CONFIG.navigation || []).filter((item) => item.visible !== false);
  if (!navList || items.length === 0) return;

  navList.innerHTML = items
    .map(
      (item, idx) => `
      <li class="navbar-item">
        <button class="navbar-link${idx === 0 ? ' active' : ''}" type="button" data-nav-link data-target="${esc(item.id)}">
          ${esc(item.label)}
        </button>
      </li>`
    )
    .join('');

  if (pagesRoot) {
    pagesRoot.innerHTML = items
      .map(
        (item, idx) =>
          `<article class="${esc(item.id)}${idx === 0 ? ' active' : ''}" data-page="${esc(item.id)}"></article>`
      )
      .join('');
  }
})();

/*-----------------------------------*\
  #RENDER ABOUT PAGE
\*-----------------------------------*/

(function renderAbout() {
  const container = document.querySelector('[data-page="about"]');
  const a = CONFIG.about;
  if (!container || !a) return;

  const paragraphsHtml = (a.paragraphs || []).map((text) => `<p>${esc(text)}</p>`).join('');
  const statsHtml = (a.stats || [])
    .map(
      (s) => `
      <div class="stat-card">
        <span class="stat-value">${esc(s.value)}</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`
    )
    .join('');

  const servicesHtml = (a.services || [])
    .map(
      (srv) => `
      <li class="service-item">
        <div class="service-icon-box">
          <img src="${esc(srv.icon)}" alt="${esc(srv.title)}" width="40" height="40">
        </div>
        <div class="service-content-box">
          <h4 class="h4 service-item-title">${esc(srv.title)}</h4>
          <p class="service-item-text">${esc(srv.description)}</p>
        </div>
      </li>`
    )
    .join('');

  const testimonialsHtml = (a.testimonials || [])
    .map(
      (t) => `
      <li class="testimonials-item">
        <div class="content-card" data-testimonials-item data-testimonials-date="${esc(t.date)}" data-testimonials-role="${esc(t.role)}">
          <figure class="testimonials-avatar-box">
            <img src="${esc(t.avatar)}" alt="${esc(t.name)}" width="60" height="60" data-testimonials-avatar>
          </figure>
          <h4 class="h4 testimonials-item-title" data-testimonials-title>${esc(t.name)}</h4>
          <div class="testimonials-text" data-testimonials-text>
            <p>${esc(t.quote)}</p>
          </div>
        </div>
      </li>`
    )
    .join('');

  const demosHtml = (a.demos || [])
    .map(
      (d) => `
      <li class="clients-item">
        <a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer" data-tooltip="Open ${esc(d.title)}">
          <img src="${esc(d.image)}" alt="${esc(d.title)}" loading="lazy">
          <span class="client-caption">${esc(d.title)}</span>
        </a>
      </li>`
    )
    .join('');

  container.innerHTML = `
    <header>
      <h2 class="h2 article-title">${esc(a.title)}</h2>
    </header>
    <section class="about-text">
      ${paragraphsHtml}
      <div class="quick-stats">${statsHtml}</div>
    </section>
    <section class="service">
      <h3 class="h3 service-title">${esc(a.servicesTitle)}</h3>
      <ul class="service-list">${servicesHtml}</ul>
    </section>
    <section class="testimonials">
      <h3 class="h3 testimonials-title">${esc(a.testimonialsTitle)}</h3>
      <ul class="testimonials-list has-scrollbar">${testimonialsHtml}</ul>
    </section>
    <section class="clients">
      <h3 class="h3 clients-title">${esc(a.demosTitle)}</h3>
      <ul class="clients-list has-scrollbar">${demosHtml}</ul>
    </section>`;
})();

/*-----------------------------------*\
  #RENDER EXPERIENCE PAGE
\*-----------------------------------*/

(function renderExperience() {
  const container = document.querySelector('[data-page="experience"]');
  const exp = CONFIG.experience;
  if (!container || !exp) return;

  const renderTimeline = (items) =>
    (items || [])
      .map(
        (item) => `
        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">${esc(item.title)}</h4>
          <span>${esc(item.period)}</span>
          <p class="timeline-text">${esc(item.description)}</p>
        </li>`
      )
      .join('');

  const skillsHtml = (exp.skills || [])
    .map(
      (skill) => `
      <li class="skills-item">
        <div class="title-wrapper">
          <h5 class="h5">${esc(skill.name)}</h5>
          <data value="${esc(skill.level)}">${esc(skill.level)}%</data>
        </div>
        <div class="skill-progress-bg">
          <div class="skill-progress-fill" style="width: ${Number(skill.level) || 0}%;"></div>
        </div>
      </li>`
    )
    .join('');

  container.innerHTML = `
    <header class="experience-header">
      <h2 class="h2 article-title">${esc(exp.title)}</h2>
      <a href="${esc(exp.resumePdf)}" download="${esc(exp.resumeFileName)}" class="btn-resume">
        <ion-icon name="download-outline"></ion-icon>
        <span>${esc(exp.resumeButtonText)}</span>
      </a>
    </header>
    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box"><ion-icon name="briefcase-outline"></ion-icon></div>
        <h3 class="h3">${esc(exp.workTitle)}</h3>
      </div>
      <ol class="timeline-list">${renderTimeline(exp.work)}</ol>
    </section>
    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box"><ion-icon name="school-outline"></ion-icon></div>
        <h3 class="h3">${esc(exp.educationTitle)}</h3>
      </div>
      <ol class="timeline-list">${renderTimeline(exp.education)}</ol>
    </section>
    <section class="skill">
      <div class="btn-skill">
        <h3 class="h3 skills-title">${esc(exp.skillsTitle)}</h3>
      </div>
      <ul class="skills-list content-card">${skillsHtml}</ul>
    </section>`;
})();

/*-----------------------------------*\
  #RENDER PORTFOLIO PAGE
\*-----------------------------------*/

(function renderPortfolio() {
  const container = document.querySelector('[data-page="portfolio"]');
  const pf = CONFIG.portfolio;
  if (!container || !pf) return;

  const filters = pf.filters || [{ id: 'all', label: 'All' }];

  const filterButtonsHtml = filters
    .map(
      (f, idx) => `
      <li class="filter-item">
        <button class="${idx === 0 ? 'active' : ''}" type="button" data-filter-btn data-filter="${esc(f.id)}">
          ${esc(f.label)}
        </button>
      </li>`
    )
    .join('');

  const selectItemsHtml = filters
    .map(
      (f) => `
      <li class="select-item">
        <button type="button" data-select-item data-filter="${esc(f.id)}">${esc(f.label)}</button>
      </li>`
    )
    .join('');

  const projectsHtml = (pf.projects || [])
    .map(
      (proj) => `
      <li class="project-item active" data-filter-item data-category="${esc(proj.categoryId)}">
        <a href="${esc(proj.url)}" target="_blank" rel="noopener noreferrer">
          <figure class="project-img">
            <div class="project-item-icon-box">
              <ion-icon name="${esc(proj.icon || 'eye-outline')}"></ion-icon>
            </div>
            <img src="${esc(proj.image)}" alt="${esc(proj.title)}" loading="lazy">
          </figure>
          <h3 class="project-title">${esc(proj.title)}</h3>
          <p class="project-category">${esc(proj.categoryLabel)}</p>
        </a>
      </li>`
    )
    .join('');

  container.innerHTML = `
    <header>
      <h2 class="h2 article-title">${esc(pf.title)}</h2>
    </header>
    <section class="projects">
      <ul class="filter-list">${filterButtonsHtml}</ul>
      <div class="filter-select-box">
        <button class="filter-select" type="button" data-select>
          <div class="select-value" data-select-value>All Categories</div>
          <div class="select-icon"><ion-icon name="chevron-down"></ion-icon></div>
        </button>
        <ul class="select-list">${selectItemsHtml}</ul>
      </div>
      <ul class="project-list">${projectsHtml}</ul>
    </section>`;
})();

/*-----------------------------------*\
  #RENDER ACHIEVEMENTS PAGE
\*-----------------------------------*/

(function renderAchievements() {
  const container = document.querySelector('[data-page="achievements"]');
  const ach = CONFIG.achievements;
  if (!container || !ach) return;

  const itemsHtml = (ach.items || [])
    .map(
      (item) => `
      <li class="achievement-item">
        <button type="button" class="achievement-card" data-cert-item>
          <figure class="achievement-banner-box">
            <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">
          </figure>
          <div class="achievement-content">
            <div class="achievement-meta">
              <p class="achievement-category">${esc(item.category)}</p>
              <span class="dot"></span>
              <time datetime="${esc(item.datetime || '')}">${esc(item.date)}</time>
            </div>
            <h3 class="h3 achievement-item-title">${esc(item.title)}</h3>
          </div>
        </button>
      </li>`
    )
    .join('');

  container.innerHTML = `
    <header>
      <h2 class="h2 article-title">${esc(ach.title)}</h2>
    </header>
    <section class="achievements-posts">
      <ul class="achievements-posts-list">${itemsHtml}</ul>
    </section>`;
})();

/*-----------------------------------*\
  #RENDER CONTACT PAGE
\*-----------------------------------*/

(function renderContact() {
  const container = document.querySelector('[data-page="contact"]');
  const c = CONFIG.contact;
  if (!container || !c) return;

  const safeMapUrl = c.showMap ? safeEmbedUrl(c.mapEmbedUrl) : '';
  const mapHtml = safeMapUrl
    ? `<section class="mapbox" data-mapbox>
         <figure>
           <iframe
             title="Location Map"
             src="${esc(safeMapUrl)}"
             width="400"
             height="300"
             loading="lazy"
             sandbox="allow-scripts allow-same-origin"
             referrerpolicy="no-referrer-when-downgrade"></iframe>
         </figure>
       </section>`
    : '';

  const ph = c.placeholders || {};
  const email = c.directEmail || '';

  container.innerHTML = `
    <header>
      <h2 class="h2 article-title">${esc(c.title)}</h2>
    </header>
    ${mapHtml}
    <section class="direct-contact-bar">
      <div class="direct-email-info">
        <span class="direct-label">Direct Email</span>
        <a href="${esc(safeUrl(`mailto:${email}`))}" class="direct-email-link">${esc(email)}</a>
      </div>
      <button type="button" class="copy-email-btn" data-copy-email="${esc(email)}">
        <ion-icon name="copy-outline"></ion-icon>
        <span>Copy Email</span>
      </button>
    </section>
    <section class="contact-form">
      <h3 class="h3 form-title">${esc(c.formTitle)}</h3>
      <form class="form" id="form" data-form novalidate>
        <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">
        <div class="input-wrapper">
          <input type="text" name="name" class="form-input" maxlength="100" placeholder="${esc(ph.name || 'Your Full Name')}" required data-form-input>
          <input type="email" name="email" class="form-input" maxlength="120" placeholder="${esc(ph.email || 'Your Email Address')}" required data-form-input>
        </div>
        <input type="text" name="subject" class="form-input subject-input" maxlength="140" placeholder="${esc(ph.subject || 'Subject')}" required data-form-input>
        <textarea name="message" class="form-input" maxlength="2000" placeholder="${esc(ph.message || 'Write your message here...')}" required data-form-input></textarea>
        <div class="form-actions">
          <button class="form-btn" type="submit" disabled data-form-btn>
            <ion-icon name="paper-plane"></ion-icon>
            <span>${esc(c.submitText || 'Send Message')}</span>
          </button>
        </div>
        <div class="form-status" data-form-status hidden></div>
      </form>
    </section>`;
})();

/*-----------------------------------*\
  #RENDER ANY CUSTOM SECTIONS (e.g. blog, awards, talks)
\*-----------------------------------*/

(function renderCustomSections() {
  const builtIn = new Set(['about', 'experience', 'portfolio', 'achievements', 'contact']);
  const items = (CONFIG.navigation || []).filter(
    (item) => item.visible !== false && !builtIn.has(item.id)
  );

  items.forEach((navItem) => {
    const container = document.querySelector(`[data-page="${navItem.id}"]`);
    if (!container) return;

    const section = CONFIG[navItem.id] || {};
    const title = section.title || navItem.label || navItem.id;

    const paragraphsHtml = (section.paragraphs || [])
      .map((text) => `<p>${esc(text)}</p>`)
      .join('');

    const cardsHtml = (section.items || [])
      .map((card) => {
        const imgHtml = card.image
          ? `<figure class="achievement-banner-box">
               <img src="${esc(card.image)}" alt="${esc(card.title || title)}" loading="lazy">
             </figure>`
          : '';

        const metaParts = [];
        if (card.category) metaParts.push(`<p class="achievement-category">${esc(card.category)}</p>`);
        if (card.category && card.date) metaParts.push('<span class="dot"></span>');
        if (card.date) metaParts.push(`<time datetime="${esc(card.datetime || '')}">${esc(card.date)}</time>`);

        const descHtml = card.description
          ? `<p class="achievement-desc">${esc(card.description)}</p>`
          : '';

        const inner = `
          ${imgHtml}
          <div class="achievement-content">
            ${metaParts.length ? `<div class="achievement-meta">${metaParts.join('')}</div>` : ''}
            <h3 class="h3 achievement-item-title">${esc(card.title || '')}</h3>
            ${descHtml}
          </div>`;

        if (card.url) {
          return `
            <li class="achievement-item">
              <a href="${esc(safeUrl(card.url, false))}" target="_blank" rel="noopener noreferrer" class="achievement-card">
                ${inner}
              </a>
            </li>`;
        }

        return `
          <li class="achievement-item">
            <button type="button" class="achievement-card" ${card.image ? 'data-cert-item' : ''}>
              ${inner}
            </button>
          </li>`;
      })
      .join('');

    const timelineHtml = (section.timeline || []).length
      ? `<section class="timeline">
           <ol class="timeline-list">
             ${section.timeline
               .map(
                 (t) => `
                 <li class="timeline-item">
                   <h4 class="h4 timeline-item-title">${esc(t.title)}</h4>
                   ${t.period ? `<span>${esc(t.period)}</span>` : ''}
                   ${t.description ? `<p class="timeline-text">${esc(t.description)}</p>` : ''}
                 </li>`
               )
               .join('')}
           </ol>
         </section>`
      : '';

    container.innerHTML = `
      <header>
        <h2 class="h2 article-title">${esc(title)}</h2>
      </header>
      ${paragraphsHtml ? `<section class="about-text">${paragraphsHtml}</section>` : ''}
      ${cardsHtml ? `<section class="achievements-posts"><ul class="achievements-posts-list">${cardsHtml}</ul></section>` : ''}
      ${timelineHtml}`;
  });
})();

/*-----------------------------------*\
  #SIDEBAR TOGGLE (MOBILE)
\*-----------------------------------*/

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener('click', () => {
    const isActive = sidebar.classList.toggle('active');
    sidebarBtn.setAttribute('aria-expanded', String(isActive));
  });
}

/*-----------------------------------*\
  #PAGE NAVIGATION & HASH SYNC
\*-----------------------------------*/

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

function activatePage(targetPage, updateHash = true) {
  let matched = false;

  pages.forEach((page) => {
    const isMatch = page.dataset.page === targetPage;
    page.classList.toggle('active', isMatch);
    if (isMatch) matched = true;
  });

  if (!matched && navigationLinks.length > 0) {
    targetPage = navigationLinks[0].dataset.target;
    pages.forEach((page) => {
      page.classList.toggle('active', page.dataset.page === targetPage);
    });
  }

  navigationLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.target === targetPage);
  });

  if (updateHash && window.location.hash !== `#${targetPage}`) {
    history.replaceState(null, '', `#${targetPage}`);
  }

  if (window.scrollY > 20) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (window.updateTimelineDots) {
    requestAnimationFrame(window.updateTimelineDots);
  }
}

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const target = link.dataset.target;
    if (target) activatePage(target, true);
  });
});

window.addEventListener('hashchange', () => {
  const hashTarget = window.location.hash.replace('#', '').trim();
  if (hashTarget) activatePage(hashTarget, false);
});

const initialHash = window.location.hash.replace('#', '').trim();
if (initialHash) {
  activatePage(initialHash, false);
} else if (navigationLinks.length > 0) {
  activatePage(navigationLinks[0].dataset.target, false);
}

/*-----------------------------------*\
  #PORTFOLIO FILTERING
\*-----------------------------------*/

const filterBtns = document.querySelectorAll('[data-filter-btn]');
const selectBtn = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-select-value]');
const filterItems = document.querySelectorAll('[data-filter-item]');

function applyFilter(category) {
  filterItems.forEach((item) => {
    const matches = category === 'all' || item.dataset.category === category;
    item.classList.toggle('active', matches);
  });

  filterBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === category);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter || 'all';
    applyFilter(category);
    if (selectValue) selectValue.textContent = btn.textContent.trim();
  });
});

if (selectBtn) {
  selectBtn.addEventListener('click', () => {
    selectBtn.classList.toggle('active');
  });
}

selectItems.forEach((item) => {
  item.addEventListener('click', () => {
    const category = item.dataset.filter || 'all';
    applyFilter(category);
    if (selectValue) selectValue.textContent = item.textContent.trim();
    if (selectBtn) selectBtn.classList.remove('active');
  });
});

/*-----------------------------------*\
  #TESTIMONIALS MODAL
\*-----------------------------------*/

const testimonialItems = document.querySelectorAll('[data-testimonials-item]');
const modalContainer = document.querySelector('[data-modal-container]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const overlay = document.querySelector('[data-overlay]');
const modalImg = document.querySelector('[data-modal-img]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalRole = document.querySelector('[data-modal-role]');
const modalDate = document.querySelector('[data-modal-date]');
const modalText = document.querySelector('[data-modal-text]');

function toggleTestimonialModal(forceClose = false) {
  if (!modalContainer) return;
  if (forceClose) {
    modalContainer.classList.remove('active');
  } else {
    modalContainer.classList.toggle('active');
  }
}

testimonialItems.forEach((item) => {
  item.addEventListener('click', () => {
    const avatar = item.querySelector('[data-testimonials-avatar]');
    const title = item.querySelector('[data-testimonials-title]');
    const text = item.querySelector('[data-testimonials-text]');

    if (modalImg && avatar) {
      modalImg.src = avatar.src;
      modalImg.alt = avatar.alt;
    }
    if (modalTitle && title) modalTitle.textContent = title.textContent.trim();
    if (modalRole) modalRole.textContent = item.dataset.testimonialsRole || '';
    if (modalDate) modalDate.textContent = item.dataset.testimonialsDate || '';
    if (modalText && text) {
      modalText.textContent = '';
      const p = document.createElement('p');
      p.textContent = text.textContent.trim();
      modalText.appendChild(p);
    }

    toggleTestimonialModal();
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => toggleTestimonialModal(true));
if (overlay) overlay.addEventListener('click', () => toggleTestimonialModal(true));

/*-----------------------------------*\
  #ACHIEVEMENTS CERTIFICATE LIGHTBOX
\*-----------------------------------*/

const certItems = document.querySelectorAll('[data-cert-item]');
const certModalContainer = document.querySelector('[data-cert-modal-container]');
const certOverlay = document.querySelector('[data-cert-overlay]');
const certCloseBtn = document.querySelector('[data-cert-close-btn]');
const certModalImg = document.querySelector('[data-cert-modal-img]');
const certModalCategory = document.querySelector('[data-cert-modal-category]');
const certModalTitle = document.querySelector('[data-cert-modal-title]');
const certModalDate = document.querySelector('[data-cert-modal-date]');

function closeCertModal() {
  if (certModalContainer) certModalContainer.classList.remove('active');
}

certItems.forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const category = card.querySelector('.achievement-category');
    const title = card.querySelector('.achievement-item-title');
    const date = card.querySelector('time');

    if (certModalImg && img) {
      certModalImg.src = img.src;
      certModalImg.alt = img.alt;
    }
    if (certModalCategory && category) certModalCategory.textContent = category.textContent.trim();
    if (certModalTitle && title) certModalTitle.textContent = title.textContent.trim();
    if (certModalDate && date) certModalDate.textContent = date.textContent.trim();

    if (certModalContainer) certModalContainer.classList.add('active');
  });
});

if (certCloseBtn) certCloseBtn.addEventListener('click', closeCertModal);
if (certOverlay) certOverlay.addEventListener('click', closeCertModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleTestimonialModal(true);
    closeCertModal();
  }
});

/*-----------------------------------*\
  #DIRECT EMAIL CONTACT FORM & COPY
\*-----------------------------------*/

const directEmail = (CONFIG.contact && CONFIG.contact.directEmail) || 'sambitkumarbhuyan566@gmail.com';
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');
const formStatus = document.querySelector('[data-form-status]');
const copyEmailBtn = document.querySelector('[data-copy-email]');

function updateFormButtonState() {
  if (!form || !formBtn) return;
  const allFilled = Array.from(formInputs).every((input) => input.value.trim().length > 0);
  const isValid = allFilled && form.checkValidity();
  formBtn.disabled = !isValid;
}

formInputs.forEach((input) => {
  input.addEventListener('input', updateFormButtonState);
});

if (form) {
  let lastSubmitAt = 0;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) return;

    const botcheck = form.elements.botcheck;
    if (botcheck && botcheck.checked) return;

    const now = Date.now();
    if (now - lastSubmitAt < 15000) {
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.classList.add('error');
        formStatus.textContent = 'Please wait a few seconds before sending another message.';
      }
      return;
    }

    const accessKey =
      (CONFIG.contact && CONFIG.contact.web3formsAccessKey) ||
      'a708275a-f59e-417c-9e0a-5085be9a25bd';

    const formData = new FormData(form);
    formData.append('access_key', accessKey);

    const btnLabel = formBtn ? formBtn.querySelector('span') : null;
    const originalText = btnLabel ? btnLabel.textContent : 'Send Message';

    if (btnLabel) btnLabel.textContent = 'Sending...';
    if (formBtn) formBtn.disabled = true;
    if (formStatus) {
      formStatus.hidden = true;
      formStatus.classList.remove('error');
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success !== false) {
        lastSubmitAt = Date.now();
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.classList.remove('error');
          formStatus.textContent = 'Success! Your message has been sent.';
        }
        form.reset();
        updateFormButtonState();
      } else {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.classList.add('error');
          formStatus.textContent = `Error: ${data.message || 'Unable to send message.'}`;
        }
      }
    } catch {
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.classList.add('error');
        formStatus.textContent = 'Something went wrong. Please try again.';
      }
    } finally {
      if (btnLabel) btnLabel.textContent = originalText;
      updateFormButtonState();
    }
  });
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

document.querySelectorAll('[data-copy-name]').forEach((nameEl) => {
  let nameTimer = null;
  const triggerCopy = async () => {
    const value = nameEl.dataset.copyName || '';
    if (!value) return;
    await copyToClipboard(value);
    nameEl.classList.add('copied');
    if (window.showAppTooltip) window.showAppTooltip(nameEl, 'Copied!', true);
    if (nameTimer) clearTimeout(nameTimer);
    nameTimer = setTimeout(() => {
      nameEl.classList.remove('copied');
    }, 1200);
  };

  nameEl.addEventListener('click', triggerCopy);
  nameEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerCopy();
    }
  });
});

document.querySelectorAll('[data-copy-value]').forEach((btn) => {
  let resetTimer = null;
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copyValue || '';
    if (!value) return;
    await copyToClipboard(value);

    const icon = btn.querySelector('ion-icon');
    btn.classList.add('copied');
    if (icon) icon.setAttribute('name', 'checkmark-outline');
    if (window.showAppTooltip) window.showAppTooltip(btn, 'Copied!', true);

    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      btn.classList.remove('copied');
      if (icon) icon.setAttribute('name', 'copy-outline');
    }, 1600);
  });
});

/*-----------------------------------*\
  #PRODUCTION FLOATING TOOLTIPS
\*-----------------------------------*/

(function initTooltips() {
  const tooltip = document.createElement('div');
  tooltip.className = 'app-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltip);

  let activeTarget = null;
  let autoHideTimer = null;

  function positionTooltip(target) {
    const rect = target.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    const margin = 10;

    let left = rect.left + rect.width * 0.5 - tipRect.width * 0.5;
    left = Math.max(margin, Math.min(window.innerWidth - tipRect.width - margin, left));

    let top = rect.top - tipRect.height - 8;
    if (top < margin) {
      top = rect.bottom + 8;
    }

    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
  }

  function show(target, text, isSuccess = false) {
    if (!target || !text) return;
    if (autoHideTimer) {
      clearTimeout(autoHideTimer);
      autoHideTimer = null;
    }

    activeTarget = target;
    tooltip.textContent = text;
    tooltip.classList.toggle('success', isSuccess);
    tooltip.classList.add('visible');
    positionTooltip(target);

    if (isSuccess) {
      autoHideTimer = setTimeout(() => hide(), 1100);
    }
  }

  function hide() {
    if (autoHideTimer) {
      clearTimeout(autoHideTimer);
      autoHideTimer = null;
    }
    activeTarget = null;
    tooltip.classList.remove('visible', 'success');
  }

  window.showAppTooltip = show;

  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const target = e.target.closest('[data-tooltip]');
    if (!target) return;
    show(target, target.dataset.tooltip, false);
  });

  document.addEventListener('pointerout', (e) => {
    if (!activeTarget) return;
    const related = e.relatedTarget ? e.relatedTarget.closest('[data-tooltip]') : null;
    if (related !== activeTarget) hide();
  });

  document.addEventListener('pointerdown', (e) => {
    if (activeTarget && !e.target.closest('[data-tooltip]')) hide();
  });

  document.addEventListener('focusin', (e) => {
    const target = e.target.closest('[data-tooltip]');
    if (!target) return;
    try {
      if (target.matches(':focus-visible')) {
        show(target, target.dataset.tooltip, false);
      }
    } catch {
      // Ignore if :focus-visible is unsupported
    }
  });

  document.addEventListener('focusout', () => hide());
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hide();
  });
})();

if (copyEmailBtn) {
  let emailTimer = null;
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copyEmail || directEmail;
    const label = copyEmailBtn.querySelector('span');
    const icon = copyEmailBtn.querySelector('ion-icon');
    await copyToClipboard(email);

    copyEmailBtn.classList.add('copied');
    if (icon) icon.setAttribute('name', 'checkmark-outline');
    if (label) label.textContent = 'Copied!';

    if (emailTimer) clearTimeout(emailTimer);
    emailTimer = setTimeout(() => {
      copyEmailBtn.classList.remove('copied');
      if (icon) icon.setAttribute('name', 'copy-outline');
      if (label) label.textContent = 'Copy Email';
    }, 1600);
  });
}

const resumeBtn = document.querySelector('.btn-resume');
if (resumeBtn) {
  let resumeTimer = null;
  resumeBtn.addEventListener('click', () => {
    const label = resumeBtn.querySelector('span');
    const icon = resumeBtn.querySelector('ion-icon');
    const originalText = label ? label.textContent : 'Download Resume';

    resumeBtn.classList.add('downloaded');
    if (icon) icon.setAttribute('name', 'checkmark-circle-outline');
    if (label) label.textContent = 'Downloaded!';

    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      resumeBtn.classList.remove('downloaded');
      if (icon) icon.setAttribute('name', 'download-outline');
      if (label) label.textContent = originalText;
    }, 1800);
  });
}

/*-----------------------------------*\
  #INTERACTIVE HEXAGON PARTICLE GRID
\*-----------------------------------*/

(function initHexBackground() {
  const bg = CONFIG.background || {};
  if (bg.enabled === false) return;

  const canvas = document.getElementById('hex-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glowRgb = bg.glowColorRgb || '56, 189, 248';

  const HEX_ANGLES = Array.from({ length: 6 }, (_, i) => (Math.PI / 3) * i - Math.PI / 6);
  const HEX_COS = HEX_ANGLES.map((a) => Math.cos(a));
  const HEX_SIN = HEX_ANGLES.map((a) => Math.sin(a));

  let width = 0;
  let height = 0;
  let dpr = 1;
  let hexagons = [];
  let particles = [];
  let rafId = null;
  let time = 0;

  const mouse = {
    x: -9999,
    y: -9999,
    smoothX: -9999,
    smoothY: -9999,
    active: false,
    normX: 0,
    normY: 0,
    parallaxX: 0,
    parallaxY: 0,
    intensity: 0,
  };

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function buildGrid() {
    hexagons = [];
    particles = [];

    const isMobile = width < 640;
    const radius = isMobile ? (bg.hexRadiusMobile || 10) : (bg.hexRadiusDesktop || 13);
    const gap = bg.hexGap ?? 3;
    const stepX = Math.sqrt(3) * radius + gap;
    const stepY = 1.5 * radius + gap * 0.85;

    const cols = Math.ceil(width / stepX) + 3;
    const rows = Math.ceil(height / stepY) + 3;
    const centerX = width * 0.5;
    const centerY = height * 0.5;

    for (let row = -1; row < rows; row++) {
      for (let col = -1; col < cols; col++) {
        const offsetX = row % 2 === 0 ? 0 : stepX * 0.5;
        const baseX = col * stepX + offsetX;
        const baseY = row * stepY;

        hexagons.push({
          baseX,
          baseY,
          x: baseX,
          y: baseY,
          vx: 0,
          vy: 0,
          radius,
          depth: 0.45 + Math.random() * 0.55,
          phase: (baseX * 0.006 + baseY * 0.006) + Math.random() * 0.6,
          distCenter: Math.hypot(baseX - centerX, baseY - centerY),
          selected: Math.random() < 0.06,
        });
      }
    }

    const particleCount = isMobile
      ? (bg.particleCountMobile ?? 18)
      : (bg.particleCountDesktop ?? 34);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        orbitR: 12 + Math.random() * 24,
        orbitSpeed: (0.25 + Math.random() * 0.45) * (Math.random() < 0.5 ? 1 : -1),
        phase: Math.random() * Math.PI * 2,
        size: 1.4 + Math.random() * 2.2,
        depth: 0.35 + Math.random() * 0.65,
        alpha: 0.22 + Math.random() * 0.45,
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGrid();
  }

  function drawHexagon(cx, cy, r) {
    ctx.beginPath();
    ctx.moveTo(cx + r * HEX_COS[0], cy + r * HEX_SIN[0]);
    for (let i = 1; i < 6; i++) {
      ctx.lineTo(cx + r * HEX_COS[i], cy + r * HEX_SIN[i]);
    }
    ctx.closePath();
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    time += 0.015;

    mouse.intensity += ((mouse.active ? 1 : 0) - mouse.intensity) * 0.07;
    if (mouse.active) {
      if (mouse.smoothX < -5000) {
        mouse.smoothX = mouse.x;
        mouse.smoothY = mouse.y;
      } else {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;
      }
    }

    const targetParallaxX = mouse.active ? mouse.normX * 14 : Math.cos(time * 0.4) * 8;
    const targetParallaxY = mouse.active ? mouse.normY * 14 : Math.sin(time * 0.4) * 8;
    mouse.parallaxX += (targetParallaxX - mouse.parallaxX) * 0.05;
    mouse.parallaxY += (targetParallaxY - mouse.parallaxY) * 0.05;

    const spotRadius = bg.spotlightRadius ?? 220;
    if (mouse.intensity > 0.01) {
      const spot = ctx.createRadialGradient(
        mouse.smoothX,
        mouse.smoothY,
        0,
        mouse.smoothX,
        mouse.smoothY,
        spotRadius
      );
      spot.addColorStop(0, `rgba(${glowRgb}, ${(0.12 * mouse.intensity).toFixed(3)})`);
      spot.addColorStop(0.5, `rgba(99, 102, 241, ${(0.05 * mouse.intensity).toFixed(3)})`);
      spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);
    }

    const influenceRadius = bg.repulsionRadius ?? 155;
    const influenceSq = influenceRadius * influenceRadius;
    const repulsionStrength = bg.repulsionStrength ?? 14;
    const orbitSpeed = bg.orbitSpeed ?? 0.95;
    const orbitBaseR = bg.orbitRadius ?? 3.2;

    // Collect glowing hexagons separately so base grid renders in 1 batched stroke call
    const glowingHexes = [];
    ctx.beginPath();

    for (let i = 0; i < hexagons.length; i++) {
      const hex = hexagons[i];

      const orbitAngle = time * orbitSpeed + hex.phase;
      const orbitRadius = orbitBaseR * hex.depth;
      const px = hex.baseX + Math.cos(orbitAngle) * orbitRadius + mouse.parallaxX * hex.depth;
      const py = hex.baseY + Math.sin(orbitAngle) * orbitRadius + mouse.parallaxY * hex.depth;

      let proximity = 0;
      if (mouse.intensity > 0.01) {
        const dx = px - mouse.smoothX;
        const dy = py - mouse.smoothY;
        const distSq = dx * dx + dy * dy;

        if (distSq < influenceSq && distSq > 0.001) {
          const dist = Math.sqrt(distSq);
          proximity = smoothstep(influenceRadius, 0, dist) * mouse.intensity;
          const force = proximity * repulsionStrength;
          hex.vx += (px + (dx / dist) * force - hex.x) * 0.14;
          hex.vy += (py + (dy / dist) * force - hex.y) * 0.14;
        } else {
          hex.vx += (px - hex.x) * 0.1;
          hex.vy += (py - hex.y) * 0.1;
        }
      } else {
        hex.vx += (px - hex.x) * 0.1;
        hex.vy += (py - hex.y) * 0.1;
      }

      hex.vx *= 0.78;
      hex.vy *= 0.78;
      hex.x += hex.vx;
      hex.y += hex.vy;

      const ripple = 0.5 + 0.5 * Math.sin(hex.distCenter * 0.016 - time * 1.5);
      const selectedGlow = hex.selected ? 0.12 + ripple * 0.22 : 0;
      const glow = Math.min(1, proximity * 0.95 + selectedGlow);
      const scale = 0.92 + ripple * 0.05 - proximity * 0.08;
      const r = hex.radius * scale;

      if (glow > 0.16) {
        glowingHexes.push({ x: hex.x, y: hex.y, r, glow });
      } else {
        ctx.moveTo(hex.x + r * HEX_COS[0], hex.y + r * HEX_SIN[0]);
        for (let k = 1; k < 6; k++) {
          ctx.lineTo(hex.x + r * HEX_COS[k], hex.y + r * HEX_SIN[k]);
        }
        ctx.closePath();
      }
    }

    // Single fast batched stroke for all base hexagons
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
    ctx.lineWidth = 0.75;
    ctx.stroke();

    // Draw glowing hexagons with lightweight dual-stroke halo (no expensive shadowBlur)
    for (let i = 0; i < glowingHexes.length; i++) {
      const g = glowingHexes[i];
      drawHexagon(g.x, g.y, g.r);
      ctx.fillStyle = `rgba(${glowRgb}, ${(0.03 + g.glow * 0.1).toFixed(3)})`;
      ctx.fill();

      if (g.glow > 0.35) {
        ctx.strokeStyle = `rgba(${glowRgb}, ${(g.glow * 0.18).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.stroke();
      }

      ctx.strokeStyle = `rgba(${glowRgb}, ${(0.14 + g.glow * 0.52).toFixed(3)})`;
      ctx.lineWidth = 0.85 + g.glow * 0.5;
      ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const angle = time * p.orbitSpeed + p.phase;
      const drawX = p.baseX + Math.cos(angle) * p.orbitR + mouse.parallaxX * p.depth * 1.4;
      const drawY = p.baseY + Math.sin(angle) * p.orbitR + mouse.parallaxY * p.depth * 1.4;

      ctx.beginPath();
      ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${glowRgb}, ${p.alpha})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = true;
    mouse.normX = (event.clientX / width - 0.5) * 2;
    mouse.normY = (event.clientY / height - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  window.addEventListener('touchmove', (event) => {
    if (event.touches.length > 0) {
      const t = event.touches[0];
      mouse.x = t.clientX;
      mouse.y = t.clientY;
      mouse.active = true;
      mouse.normX = (t.clientX / width - 0.5) * 2;
      mouse.normY = (t.clientY / height - 0.5) * 2;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.active = false;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId && !prefersReducedMotion) {
      rafId = requestAnimationFrame(renderFrame);
    }
  });

  resize();
  renderFrame();
})();


/*-----------------------------------*\
  #EXPERIENCE TIMELINE SCROLL DOTS
\*-----------------------------------*/

(function initTimelineScrollDots() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let rafPending = false;

  function updateTimelineDots() {
    rafPending = false;
    const sections = Array.from(document.querySelectorAll('article.active .timeline'));
    if (sections.length === 0) return;

    const vh = window.innerHeight || 800;
    const focusLine = vh * 0.44;

    // 1. Find the single active timeline item across all sections
    const allItems = [];
    let activeItem = null;
    let closestDist = Infinity;

    sections.forEach((sec) => {
      sec.querySelectorAll('.timeline-item').forEach((item) => {
        allItems.push({ item, sec });
        const rect = item.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height * 0.3 - focusLine);
        if (dist < closestDist && rect.bottom > 40 && rect.top < vh - 40) {
          closestDist = dist;
          activeItem = item;
        }
      });
    });

    // 2. Determine the single active section (moves from Work -> Education on scroll)
    let activeSectionIndex = 0;
    sections.forEach((sec, idx) => {
      const titleEl = sec.querySelector('.title-wrapper');
      if (titleEl && titleEl.getBoundingClientRect().top <= focusLine + 40) {
        activeSectionIndex = idx;
      }
      if (activeItem && sec.contains(activeItem)) {
        activeSectionIndex = idx;
      }
    });

    // 3. Highlight only the active item's fixed dot in place
    allItems.forEach(({ item }) => {
      item.classList.toggle('is-active', item === activeItem);
    });

    // 4. Glow only the active section's icon and connect it seamlessly to its line below
    sections.forEach((sec, idx) => {
      const iconBox = sec.querySelector('.icon-box');
      const list = sec.querySelector('.timeline-list');
      const isCurrent = idx === activeSectionIndex;

      if (iconBox) {
        iconBox.classList.toggle('is-active', isCurrent);
      }

      if (list) {
        if (idx < activeSectionIndex) {
          list.style.setProperty('--track-progress', '100%');
        } else if (isCurrent) {
          const listRect = list.getBoundingClientRect();
          const rawProgress = (focusLine - listRect.top) / Math.max(1, listRect.height);
          const trackPct = Math.max(0, Math.min(100, rawProgress * 100));
          list.style.setProperty('--track-progress', `${trackPct.toFixed(1)}%`);
        } else {
          list.style.setProperty('--track-progress', '0%');
        }
      }
    });
  }

  function scheduleUpdate() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateTimelineDots);
    }
  }

  window.updateTimelineDots = updateTimelineDots;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  scheduleUpdate();
})();
