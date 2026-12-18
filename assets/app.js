// Module tab switching
  document.querySelectorAll('.mod-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mod-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel).classList.add('active');
    });
  });

  // Gallery: counter + glow + caption + thumbnail swap
  document.querySelectorAll('.mod-gallery').forEach(gallery => {
    const hero = gallery.querySelector('.gallery-hero');
    const heroImg = hero.querySelector('img');
    const counter = hero.querySelector('.hero-counter');
    const caption = hero.querySelector('.gallery-caption');
    const thumbs = gallery.querySelectorAll('.gallery-thumb');
    const total = thumbs.length;
    const updateCounter = idx => {
      if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    };
    const updateCaption = thumb => {
      if (caption && thumb.dataset.caption) caption.textContent = thumb.dataset.caption;
    };
    const setLoaded = () => hero.classList.add('is-loaded');
    if (heroImg.complete && heroImg.naturalWidth > 0) setLoaded();
    else heroImg.addEventListener('load', setLoaded, { once: true });
    const activeIdx = [...thumbs].findIndex(t => t.classList.contains('active'));
    updateCounter(activeIdx >= 0 ? activeIdx : 0);
    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => {
        if (thumb.classList.contains('active')) return;
        hero.classList.remove('is-loaded');
        heroImg.style.opacity = '0';
        if (caption) caption.style.opacity = '0';
        setTimeout(() => {
          heroImg.src = thumb.dataset.src;
          updateCaption(thumb);
          heroImg.addEventListener('load', () => {
            heroImg.style.opacity = '1';
            if (caption) caption.style.opacity = '1';
            setLoaded();
          }, { once: true });
        }, 180);
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        updateCounter(idx);
      });
    });
  });

  const ss = document.querySelectorAll('section[id]');
  const ls = document.querySelectorAll('.nav-links a');
  new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) ls.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)); });
  }, { threshold: 0.2 }).observe && ss.forEach(s => new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) ls.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)); });
  }, { threshold: 0.2 }).observe(s));

// Кнопка «Назад» на страницах кейсов: возврат в то резюме, откуда пришли.
// Если истории нет (прямой заход по ссылке) — уводим в /development/.
document.querySelectorAll('[data-back]').forEach(el => {
  el.addEventListener('click', e => {
    let sameSite = false;
    try { sameSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
    if (sameSite && history.length > 1) { e.preventDefault(); history.back(); }
    // иначе отрабатывает обычный href на /development/
  });
});
