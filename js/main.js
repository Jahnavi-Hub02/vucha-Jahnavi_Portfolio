// ── PARTICLES ─────────────────────────────────────────
    (function () {
      const canvas = document.getElementById('particles-canvas');
      // Disable particles on mobile for performance
      if (window.innerWidth < 768) { canvas.style.display = 'none'; return; }
      const ctx = canvas.getContext('2d');
      let particles = [];
      const COUNT = 55;
      function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
      resize(); window.addEventListener('resize', resize);
      class Particle {
        constructor() { this.reset(); }
        reset() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 1.8 + 0.3; this.sx = (Math.random() - .5) * .35; this.sy = (Math.random() - .5) * .35; this.op = Math.random() * .4 + .08; }
        update() { this.x += this.sx; this.y += this.sy; if (this.x < 0 || this.x > canvas.width) this.sx *= -1; if (this.y < 0 || this.y > canvas.height) this.sy *= -1; }
        draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fillStyle = `rgba(37,99,235,${this.op})`; ctx.fill(); }
      }
      for (let i = 0; i < COUNT; i++)particles.push(new Particle());
      function connect() {
        for (let a = 0; a < particles.length; a++)for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x, dy = particles[a].y - particles[b].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) { ctx.beginPath(); ctx.strokeStyle = `rgba(37,99,235,${.06 * (1 - d / 140)})`; ctx.lineWidth = .5; ctx.moveTo(particles[a].x, particles[a].y); ctx.lineTo(particles[b].x, particles[b].y); ctx.stroke(); }
        }
      }
      function animate() { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(p => { p.update(); p.draw(); }); connect(); requestAnimationFrame(animate); }
      animate();
    })();

    // ── THEME TOGGLE ──────────────────────────────────────
    const root = document.documentElement, toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('jv-theme') || 'dark';
    root.setAttribute('data-theme', saved); toggle.textContent = saved === 'dark' ? '🌙' : '☀️';
    toggle.addEventListener('click', () => {
      const c = root.getAttribute('data-theme'), n = c === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', n); localStorage.setItem('jv-theme', n); toggle.textContent = n === 'dark' ? '🌙' : '☀️';
    });

    // ── NAVBAR ───────────────────────────────────────────
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,.3)' : 'none';
    });
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let cur = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.getAttribute('id'); });
      navLinks.forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === '#' + cur) l.classList.add('active'); });
    });
    document.getElementById('nav-brand').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ── HAMBURGER ────────────────────────────────────────
    const hamburger = document.getElementById('hamburger'), mobileMenu = document.getElementById('mobileMenu');
    hamburger.addEventListener('click', () => { hamburger.classList.toggle('active'); mobileMenu.classList.toggle('open'); });
    function closeMobileMenu() { hamburger.classList.remove('active'); mobileMenu.classList.remove('open'); }
    document.addEventListener('click', e => { if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) closeMobileMenu(); });

    // ── LIGHTBOX ─────────────────────────────────────────
    const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
    function openLightbox(id) {
      const el = document.getElementById(id);
      const src = el?.src || el?.getAttribute('data-src') || '';
      if (!src) { return; }
      lbImg.src = src; lb.classList.add('active'); document.body.style.overflow = 'hidden';
    }
    function openLightboxImg(imgEl) {
      if (!imgEl || !imgEl.src) return;
      lbImg.src = imgEl.src; lb.classList.add('active'); document.body.style.overflow = 'hidden';
    }
    document.getElementById('lbClose').addEventListener('click', () => { lb.classList.remove('active'); document.body.style.overflow = ''; });
    lb.addEventListener('click', e => { if (e.target === lb) { lb.classList.remove('active'); document.body.style.overflow = ''; } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { lb.classList.remove('active'); document.body.style.overflow = ''; } });

    // ── SCROLL REVEAL ────────────────────────────────────
    const observer = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 70); observer.unobserve(e.target); } });
    }, { threshold: 0.07 });
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // Stagger children
    document.querySelectorAll('.skills-grid,.certs-gallery,.ach-list,.projects-small,.exp-timeline,.contact-methods').forEach(g => {
      Array.from(g.children).forEach((c, i) => c.style.transitionDelay = `${i * 55}ms`);
    });

    // ── COUNTER ANIMATION ────────────────────────────────
    function animateCounters() {
      document.querySelectorAll('.stat-num,.metric-num').forEach(el => {
        if (el.dataset.animated) return;
        el.dataset.animated = '1';
        const text = el.textContent;
        const suffix = el.dataset.suffix || text.replace(/[0-9.]/g, '');
        const target = parseFloat(el.dataset.target || text.replace(/[^0-9.]/g, ''));
        const decimals = parseInt(el.dataset.decimal || '0');
        if (isNaN(target)) { return; }
        const dur = 1400, t0 = performance.now();
        function u(now) {
          const p = Math.min((now - t0) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          const cur = target * ease;
          el.textContent = (decimals > 0 ? cur.toFixed(decimals) : Math.round(cur)) + suffix;
          if (p < 1) requestAnimationFrame(u);
        }
        requestAnimationFrame(u);
      });
    }
    const cObs = new IntersectionObserver(e => { e.forEach(ev => { if (ev.isIntersecting) { animateCounters(); } }); }, { threshold: .3 });
    // No hero stats section present; counters will animate on other visible elements as needed.

    // ── TYPING ANIMATION ─────────────────────────────────
    (function () {
      const phrases = [
        'Cybersecurity Engineer',
        'Threat Intelligence Analyst',
        'ISRO Security Intern',
        'Full-Stack Developer',
        'SOC Analyst Candidate'
      ];
      const el = document.getElementById('typed-text');
      if (!el) return;
      let phraseIdx = 0, charIdx = 0, deleting = false;
      function type() {
        const current = phrases[phraseIdx];
        if (!deleting) {
          el.textContent = current.substring(0, charIdx + 1);
          charIdx++;
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(type, 1800);
            return;
          }
        } else {
          el.textContent = current.substring(0, charIdx - 1);
          charIdx--;
          if (charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
          }
        }
        setTimeout(type, deleting ? 55 : 90);
      }
      setTimeout(type, 600);
    })();

    // ── SCROLL PROGRESS BAR ──────────────────────────────
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      document.getElementById('scroll-progress').style.width = pct + '%';
    });

    // ── BACK TO TOP ──────────────────────────────────────
    const btt = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    });

    // ── SKILL BAR ANIMATION ──────────────────────────────
    const skillBarObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          skillBarObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.skill-group').forEach(el => skillBarObs.observe(el));

    // ── FOOTER YEAR (dynamic) ────────────────────────────
    document.getElementById('footer-year').textContent = new Date().getFullYear();

    // ── CONTACT FORM (Formspree) ─────────────────────────
    // NOTE: Sign up free at https://formspree.io/ and replace
    // 'YOUR_FORM_ID' below with your actual form ID to enable real email delivery.
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqewrjel';

    async function handleSubmit() {
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const msg = document.getElementById('form-message').value.trim();
      const successEl = document.getElementById('form-success');
      const errorEl = document.getElementById('form-error');
      successEl.style.display = 'none';
      errorEl.style.display = 'none';
      if (!name || !email || !msg) { alert('Please fill in all fields.'); return; }
      const btn = document.getElementById('form-submit-btn');
      btn.textContent = '⏳ Sending…';
      btn.disabled = true;
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, message: msg })
        });
        if (res.ok) {
          successEl.style.display = 'block';
          document.getElementById('form-name').value = '';
          document.getElementById('form-email').value = '';
          document.getElementById('form-message').value = '';
          btn.textContent = '✓ Sent!';
          btn.style.background = 'linear-gradient(135deg,#059669,#10B981)';
          setTimeout(() => { btn.textContent = 'Send Message →'; btn.style.background = ''; btn.disabled = false; }, 3000);
        } else {
          throw new Error('Server error');
        }
      } catch (err) {
        errorEl.style.display = 'block';
        btn.textContent = 'Send Message →';
        btn.disabled = false;
      }
    }