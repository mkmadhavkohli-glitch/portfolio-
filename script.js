// =========================================================
// Madhav Kohli — Portfolio Scripts
// =========================================================

// Typing role rotation
const roles = ["I am a Problem Solver", "Full-Stack MERN Developer", "Java & DSA Coder", "GLA University Intern"];
const roleEl = document.getElementById('roleText');
let ri = 0, ci = 0, deleting = false;

function tick() {
  const word = roles[ri];
  if (!deleting) {
    ci++;
    roleEl.textContent = word.slice(0, ci);
    if (ci === word.length) {
      deleting = true;
      setTimeout(tick, 1400);
      return;
    }
  } else {
    ci--;
    roleEl.textContent = word.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(tick, deleting ? 35 : 70);
}
tick();

// Tabs (Story & Goals / Experience / Interests)
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// Skill bar fill animation on scroll into view
const bars = document.querySelectorAll('.bar-fill');
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.style.width = en.target.dataset.w + '%';
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => io.observe(b));

// Light / dark theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☀' : '🌙';
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navlinks = document.querySelector('.navlinks');
navToggle.addEventListener('click', () => {
  const open = navlinks.style.display === 'flex';
  navlinks.style.display = open ? 'none' : 'flex';
  Object.assign(navlinks.style, {
    flexDirection: 'column',
    position: 'absolute',
    top: '64px',
    right: '28px',
    background: 'var(--panel)',
    border: '1px solid var(--line)',
    borderRadius: '12px',
    padding: '16px 22px',
    gap: '14px'
  });
});

// Demo contact form submit (static — no backend wired up)
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Thanks! This is a static demo form — connect it to a real backend or service like Formspree to receive messages.');
  this.reset();
});
