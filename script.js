document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.querySelector(".login-form");
  const registerForm = document.querySelector(".register-form");
  const toggles = document.querySelectorAll(".toggle");

  toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      loginForm.classList.toggle("active");
      registerForm.classList.toggle("active");
    });
  });

  // --- Register form validation: enable Register only when email+password filled ---
  const regEmail = document.getElementById('reg-email');
  const regPassword = document.getElementById('reg-password');
  const registerBtn = document.getElementById('registerBtn');

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validateRegister() {
    const email = regEmail && regEmail.value.trim();
    const pass = regPassword && regPassword.value.trim();
    if (email && pass && isValidEmail(email)) {
      registerBtn.removeAttribute('disabled');
    } else {
      registerBtn.setAttribute('disabled', '');
    }
  }

  if (regEmail && regPassword && registerBtn) {
    regEmail.addEventListener('input', validateRegister);
    regPassword.addEventListener('input', validateRegister);
    // run initially in case browser pre-fills
    validateRegister();
  }

  // --- Subtle parallax for cloud layers ---
  const cloudLayers = document.querySelectorAll('#svgClouds .cloud-layer');

  // --- Login validation: enable Get Started only when fields filled (dummy test) ---
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');
  const loginBtn = document.getElementById('loginBtn');

  function validateLogin() {
    const e = loginEmail && loginEmail.value.trim();
    const p = loginPassword && loginPassword.value.trim();
    if (e && p) loginBtn.removeAttribute('disabled');
    else loginBtn.setAttribute('disabled', '');
  }

  if (loginEmail && loginPassword && loginBtn) {
    loginEmail.addEventListener('input', validateLogin);
    loginPassword.addEventListener('input', validateLogin);
    validateLogin();
  }

  function onPointerMove(e) {
    const cx = (e.clientX || (e.touches && e.touches[0].clientX) || window.innerWidth/2);
    const cy = (e.clientY || (e.touches && e.touches[0].clientY) || window.innerHeight/2);
    const nx = (cx / window.innerWidth - 0.5);
    const ny = (cy / window.innerHeight - 0.5);

    cloudLayers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed) || 0.4;
      const tx = nx * 40 * speed; // horizontal offset
      const ty = ny * 18 * speed; // vertical offset
      layer.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  }

  window.addEventListener('mousemove', onPointerMove, {passive:true});
  window.addEventListener('touchmove', onPointerMove, {passive:true});

  // --- Fly-away animation on Get Started ---
  const getStarted = document.querySelector('#loginBtn');
  if (getStarted) {
    getStarted.addEventListener('click', (e) => {
      // If button disabled, don't proceed
      if (getStarted.disabled) return;
      e.preventDefault();
      const modal = document.querySelector('.modal');
      modal.classList.add('fly-away');
      // dummy login: accept any non-empty values, then redirect after animation
      setTimeout(() => {
        window.location.href = 'landing.html';
      }, 850);
    });
  }

  // --- Header scroll behavior: toggle scrolled class so the navbar is visible with background ---
  const header = document.querySelector('.site-header');
  function onScrollHeader() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScrollHeader, {passive:true});
  // run once
  onScrollHeader();

  // --- Hide on scroll down, show on scroll up ---
  let lastScroll = window.scrollY;
  let ticking = false;
  function handleScrollDirection() {
    const current = window.scrollY;
    if (Math.abs(current - lastScroll) < 8) return;
    if (current > lastScroll && current > 120) {
      // scrolling down
      header.style.transform = 'translateY(-110%)';
    } else {
      // scrolling up
      header.style.transform = '';
    }
    lastScroll = current;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScrollDirection);
      ticking = true;
    }
  }, {passive:true});

  // --- Active nav link highlighting using IntersectionObserver ---
  const navLinks = document.querySelectorAll('.main-nav a');
  const sections = document.querySelectorAll('section[id]');
  if (navLinks.length && sections.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        const link = document.querySelector('.main-nav a[href="#' + id + '"]');
        if (link) link.classList.toggle('active', entry.isIntersecting && entry.intersectionRatio > 0.5);
      });
    }, { threshold: [0.5] });
    sections.forEach(s => obs.observe(s));
  }

  // --- Testimonials rotate ---
  const testiEls = document.querySelectorAll('.testi');
  if (testiEls.length) {
    let ti = 0;
    setInterval(() => {
      testiEls.forEach((el,i)=> el.classList.toggle('active', i===ti));
      ti = (ti+1) % testiEls.length;
    }, 4200);
  }

  // --- Services accordion behavior ---
  const serviceItems = document.querySelectorAll('.service-item');
  const detailTitle = document.getElementById('detailTitle');
  const detailText = document.getElementById('detailText');
  const detailCTA = document.getElementById('detailCTA');
  const detailIcon = document.getElementById('detailIcon');

  const serviceData = {
    security: {
      title: 'Security assessment',
      text: 'Get a clear view of your cloud security. Through manual and automated checks we assess your posture and provide an actionable report to reduce risks and strengthen defenses.',
      cta: 'Find out more →',
      icon: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#EAF6FF"/><path d="M6 12h12" stroke="#0B63A8" stroke-width="1.5" stroke-linecap="round"/></svg>'
    },
    cost: {
      title: 'Cost-optimization',
      text: 'Lower your cloud spend with optimization audits and automated recommendations that remove waste and improve ROI across your infrastructure.',
      cta: 'Save costs →',
      icon: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FFF5EA"/><path d="M6 14l4-4 6 6" stroke="#FF8C42" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    migrate: {
      title: 'Build & Migrate',
      text: 'We help design and execute migrations with minimal downtime, modernizing apps and data for the cloud while keeping your teams productive.',
      cta: 'Migrate now →',
      icon: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#EEF9F3"/><path d="M6 12h6l4-4" stroke="#06A86B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    wafr: {
      title: 'WAFR',
      text: 'Web application firewall rules, runtime protection and continuous tuning to keep your apps safe from common and advanced attacks.',
      cta: 'Protect apps →',
      icon: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#F3F1FF"/><path d="M12 6v6l4 2" stroke="#5A4AE3" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    strategy: {
      title: 'Strategy',
      text: 'Product and cloud strategy sessions to align leaders on roadmaps, costs, and the technical direction that unlocks growth.',
      cta: 'Book a session →',
      icon: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FFF7EE"/><path d="M6 18l6-12 6 12" stroke="#F08C00" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    }
  };

  function setActiveService(key) {
    serviceItems.forEach(item => {
      const is = item.dataset.key === key;
      item.classList.toggle('active', is);
      const btn = item.querySelector('button');
      if (btn) btn.setAttribute('aria-expanded', is ? 'true' : 'false');
      const dot = item.querySelector('.dot');
      if (dot) dot.textContent = is ? '−' : '+';
    });
    const data = serviceData[key];
    if (data) {
      if (detailTitle) detailTitle.textContent = data.title;
      if (detailText) detailText.textContent = data.text;
      if (detailCTA) { detailCTA.textContent = data.cta; detailCTA.href = '#contact'; }
      if (detailIcon) detailIcon.innerHTML = data.icon;
    }
  }

  if (serviceItems.length) {
    serviceItems.forEach(item => {
      const key = item.dataset.key;
      const btn = item.querySelector('button');
      if (btn) {
        // make button keyboard accessible and clickable
        btn.setAttribute('type', 'button');
        btn.addEventListener('click', (e) => { e.preventDefault(); setActiveService(key); });
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveService(key); } });
      } else {
        item.addEventListener('click', () => setActiveService(key));
      }
    });
    // set initial state
    const active = document.querySelector('.service-item.active');
    setActiveService(active ? active.dataset.key : 'security');
  }

  // --- Modal for Terms / Privacy ---
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalCloseFooter = document.getElementById('modalCloseFooter');

  const policies = {
    terms: {
      title: 'Terms of Service',
      body: `
        <p>Last updated: February 15, 2026</p>
        <p>Welcome to Ebolt. These Terms of Service ("Terms") govern your access to and use of our website, products and services (the "Service"). By accessing or using the Service you agree to be bound by these Terms.</p>
        <h3>Using the Service</h3>
        <p>You must be at least 16 years old to use the Service. You agree to use the Service only for lawful purposes and in compliance with these Terms and all applicable laws.</p>
        <h3>Accounts</h3>
        <p>When you create an account you must provide accurate information and keep your credentials secure. You are responsible for activity on your account and for any losses resulting from unauthorized use.</p>
        <h3>Paid Services</h3>
        <p>Some features require payment. Fees, billing cycles and refund policies are described in the pricing section of the Service. We may suspend access for unpaid accounts.</p>
        <h3>Limitation of Liability</h3>
        <p>To the maximum extent permitted by law, Ebolt (and its affiliates and service providers) will not be liable for indirect, incidental, special or consequential damages arising out of your use of the Service.</p>
        <p>These Terms are a summary and do not cover every possible detail. For full legal notices, contact legal@ebolt.example.</p>
      `
    },
    privacy: {
      title: 'Privacy Policy',
      body: `
        <p>Last updated: February 15, 2026</p>
        <p>Ebolt collects and uses personal information to provide and improve our Service. This policy explains what we collect, how we use it, and your choices.</p>
        <h3>Information We Collect</h3>
        <p>We collect information you provide directly (such as account details and communications), information from your use of the Service (logs, device and usage data), and information from third-party services when you connect them.</p>
        <h3>How We Use Information</h3>
        <p>We use information to operate, maintain and improve the Service, to provide support, process transactions, send updates, and for security and fraud prevention.</p>
        <h3>Cookies & Tracking</h3>
        <p>We use cookies and similar technologies to personalize content and analyze usage. You can control cookies through your browser settings.</p>
        <h3>Sharing & Security</h3>
        <p>We do not sell personal information. We may share information with service providers or to comply with legal obligations. We take reasonable measures to protect data but cannot guarantee absolute security.</p>
        <h3>Your Choices</h3>
        <p>You can access, correct, or delete your account information by contacting support. For marketing preferences, follow unsubscribe links in messages.</p>
        <p>If you have questions about privacy, contact privacy@ebolt.example.</p>
      `
    }
  };

  function openModal(key) {
    const p = policies[key];
    if (!modalOverlay || !p) return;
    modalTitle.innerText = p.title;
    modalBody.innerHTML = p.body;
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    // focus close button for accessibility
    setTimeout(() => modalClose && modalClose.focus(), 50);
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  // attach click listeners to any link with data-modal
  document.querySelectorAll('[data-modal]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const key = el.getAttribute('data-modal');
      openModal(key);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCloseFooter) modalCloseFooter.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  // ESC to close
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

});
