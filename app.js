/* STA191 site interactions — no external dependencies */

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  const setOpen = (open) => {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  navToggle.addEventListener('click', () => setOpen(!navLinks.classList.contains('open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 820) setOpen(false); });
}

// ---- Session tabs (buttons in the tab bar + prev/next pager buttons) ----
function activateTab(id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === id));
  const head = document.querySelector('.lesson-head');
  if (head) window.scrollTo({ top: head.offsetHeight - 40, behavior: 'smooth' });
}
document.querySelectorAll('.tab-btn, .tab-next, .tab-prev').forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

// ---- Reveal the CSS bar chart (Week 1) ----
const revealBtn = document.getElementById('revealChart');
if (revealBtn) {
  revealBtn.addEventListener('click', () => {
    document.getElementById('chartBox').style.display = 'block';
    revealBtn.style.display = 'none';
  });
}

// ---- Generic reveal toggles (Chapter 2 demos) ----
document.querySelectorAll('[data-reveal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const t = document.getElementById(btn.getAttribute('data-reveal'));
    if (t) t.style.display = 'block';
    btn.style.display = 'none';
  });
});

// ---- Self-check quiz ----
document.querySelectorAll('#quiz .q-item').forEach(item => {
  const correct = parseInt(item.dataset.correct, 10);
  const opts = item.querySelectorAll('.opt');
  const fb = item.querySelector('.q-fb');
  opts.forEach((opt, i) => {
    opt.addEventListener('click', () => {
      opts.forEach(o => o.classList.remove('correct', 'wrong'));
      if (i === correct) {
        opt.classList.add('correct');
        fb.textContent = '✔ Correct!';
        fb.style.color = 'var(--accent-ink)';
      } else {
        opt.classList.add('wrong');
        opts[correct].classList.add('correct');
        fb.textContent = '✘ Not quite — the highlighted answer is right.';
        fb.style.color = 'var(--rose-ink)';
      }
    });
  });
});
