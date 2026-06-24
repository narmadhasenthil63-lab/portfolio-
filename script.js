/* ===========================================================
   S. Narmadha Devi — Portfolio Script (v2)
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Loading Screen ---------- */
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  let loadProgress = 0;
  const loadInterval = setInterval(() => {
    loadProgress += Math.random() * 18;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      setTimeout(() => loader.classList.add('hidden'), 350);
    }
    loaderFill.style.width = loadProgress + '%';
  }, 180);

  /* ---------- 2. Custom Cursor Glow ---------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateGlow(){
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  document.querySelectorAll('a, button, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => cursorGlow.style.transform = 'translate(-50%,-50%) scale(1.5)');
    el.addEventListener('mouseleave', () => cursorGlow.style.transform = 'translate(-50%,-50%) scale(1)');
  });

  /* ---------- 3. Scroll Progress Bar ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = (scrollTop / docHeight) * 100 + '%';
  }

  /* ---------- 4. Navbar + Active Section + Back to top ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');

  function handleScroll(){
    updateScrollProgress();
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('show', window.scrollY > 500);

    let current = 'home';
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === current));
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 5. Mobile Hamburger Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });

  /* ---------- 6. Typing Animation ---------- */
  const typedRole = document.getElementById('typedRole');
  const roles = ['Full Stack Developer', 'Frontend Developer', 'UI/UX Designer', 'Freelancer', 'Entrepreneur'];
  let roleIndex = 0, charIndex = 0, typingForward = true;

  function typeLoop(){
    const currentRole = roles[roleIndex];
    if (typingForward) {
      charIndex++;
      typedRole.textContent = currentRole.substring(0, charIndex);
      if (charIndex === currentRole.length) {
        typingForward = false;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedRole.textContent = currentRole.substring(0, charIndex);
      if (charIndex === 0) {
        typingForward = true;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, typingForward ? 90 : 45);
  }
  typeLoop();

  /* ---------- 7. Particle Background ---------- */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
  }
  function createParticles(){
    const count = Math.min(80, Math.floor(window.innerWidth / 18));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.6,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.5 + 0.15,
        color: Math.random() > 0.5 ? '56,189,248' : '139,92,246'
      });
    }
  }
  function drawParticles(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.speedX; p.y += p.speedY;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  resizeCanvas(); createParticles(); drawParticles();
  window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

  /* ---------- 8. Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- 9. Counter / Statistics Animation ---------- */
  const counters = document.querySelectorAll('.counter-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  function animateCounter(el){
    const target = parseInt(el.dataset.target, 10);
    if (target === 0) { el.textContent = '0'; return; }
    let current = 0;
    const duration = 1400;
    const stepTime = 16;
    const increment = target / (duration / stepTime);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, stepTime);
  }
  counters.forEach(counter => counterObserver.observe(counter));

  /* ---------- 10. Skill Bar Animation ---------- */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---------- 11. Project Filtering ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        card.classList.toggle('hide', !(filter === 'all' || categories.includes(filter)));
      });
    });
  });

  /* ---------- 12. Mouse Parallax Effect ---------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const heroSection = document.querySelector('.hero');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / innerWidth;
      const y = (e.clientY - innerHeight / 2) / innerHeight;
      parallaxEls.forEach(el => {
        const strength = parseFloat(el.dataset.parallax) * 40;
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
    });
    heroSection.addEventListener('mouseleave', () => {
      parallaxEls.forEach(el => el.style.transform = 'translate(0,0)');
    });
  }

  /* ---------- 13. Contact Form Validation (frontend only) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  const fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
    subject: { el: document.getElementById('subject'), error: document.getElementById('subjectError') },
    message: { el: document.getElementById('message'), error: document.getElementById('messageError') }
  };

  function validateField(key){
    const { el, error } = fields[key];
    const value = el.value.trim();
    let message = '';

    if (key === 'name') {
      if (!value) message = 'Please enter your name.';
      else if (value.length < 2) message = 'Name looks too short.';
    }
    if (key === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) message = 'Please enter your email.';
      else if (!emailRegex.test(value)) message = 'Enter a valid email address.';
    }
    if (key === 'subject') {
      if (!value) message = 'Please add a subject.';
    }
    if (key === 'message') {
      if (!value) message = 'Please write a message.';
      else if (value.length < 10) message = 'Message should be at least 10 characters.';
    }

    error.textContent = message;
    el.closest('.form-group').classList.toggle('error', !!message);
    return !message;
  }

  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('blur', () => validateField(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.closest('.form-group').classList.contains('error')) validateField(key);
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      Object.keys(fields).forEach(key => { if (!validateField(key)) isValid = false; });

      if (isValid) {
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      } else {
        formSuccess.classList.remove('show');
      }
    });
  }

  /* ---------- 14. Smooth Scroll Fallback ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});
