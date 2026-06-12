// ============================================================
//  LONTSI AURELIE — script_aurelie.js
//  Particles rose/blush · effets pro · toutes les pages
// ============================================================

const canvas = document.getElementById('particles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x      = Math.random() * canvas.width;
      this.y      = Math.random() * canvas.height;
      this.size   = Math.random() * 2.2 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      // rose terracotta ou blush clair
      this.isRose = Math.random() > 0.45;
      this.alpha  = Math.random() * 0.40 + 0.12;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width)  this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      const col = this.isRose ? '#c4715a' : '#e8c4b4';
      ctx.fillStyle   = col;
      ctx.shadowBlur  = 8;
      ctx.shadowColor = col;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 9500), 160);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    const maxD = 100;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - particles[i].x;
        const dy = particles[j].y - particles[i].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < maxD) {
          ctx.save();
          ctx.globalAlpha = (1 - d/maxD) * 0.18;
          ctx.strokeStyle = particles[i].isRose === particles[j].isRose
            ? (particles[i].isRose ? '#c4715a' : '#e8c4b4')
            : '#d4956a';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resizeCanvas(); initParticles(); }, 150);
  });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => resizeCanvas()).observe(document.body);
  }

  resizeCanvas();
  initParticles();
  animate();
}

// ── HEADER SCROLL ────────────────────────────────────────────
const header = document.querySelector('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 20
      ? '0 2px 24px rgba(196,113,90,0.14)'
      : 'none';
  }, { passive: true });
}

// ── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── FADE-IN AU SCROLL ────────────────────────────────────────
const fadeTargets = document.querySelectorAll(
  '.profil-card, .info-chip, .edu-item, .exp-item, .skills-col, ' +
  '.interest-item, .cv-banner, .contact-info, .contact-form, ' +
  'section > .section-header, .sub-section'
);
if ('IntersectionObserver' in window && fadeTargets.length) {
  fadeTargets.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  fadeTargets.forEach(el => io.observe(el));
}

// ── FORMULAIRE CONTACT ───────────────────────────────────────
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✔ Message envoyé !';
    btn.style.background = 'linear-gradient(135deg, #c4715a, #e8c4b4)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent      = orig;
      btn.style.background = '';
      btn.disabled         = false;
      form.reset();
    }, 3000);
  });
}