/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.js-reveal, .stat-block, .big-quote').forEach(el => revealObserver.observe(el));

/* ── Service card stagger ── */
const gridObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.svc-card').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.07}s`;
        card.classList.add('visible');
      });
      gridObserver.unobserve(e.target);
    });
  },
  { threshold: 0.08 }
);
const svcsGrid = document.querySelector('.services-grid');
if (svcsGrid) gridObserver.observe(svcsGrid);

/* ── Counter animation ── */
function animateCount(el) {
  const target   = parseFloat(el.dataset.count);
  const prefix   = el.dataset.prefix || '';
  const suffix   = el.dataset.suffix || '';
  const decimal  = !Number.isInteger(target);
  const duration = 1400;
  const start    = performance.now();

  (function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = prefix + (decimal ? current.toFixed(1) : Math.floor(current)) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  })(start);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      animateCount(e.target);
      counterObserver.unobserve(e.target);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
