
/**
 * ============================================================
 *  AMS WATER — main.js
 *  Corporate website core functionality (Optimized & Fixed)
 * ============================================================
 */
'use strict';

/* ============================================================
   1. CONFIG
   ============================================================ */
const AMS_CONFIG = {
  // Scroll thresholds (px)
  navbarShrinkAt: 50,
  backToTopAt: 400,

  // Hero counter animation
  counterDuration: 2000,

  // Chatbot
  chatName: 'AMS Lumina',
  chatDelayMin: 900,
  chatDelayMax: 1500,
  chatFallback:
    "I'm not sure I understood that. Could you try asking about our " +
    "<strong>products</strong>, <strong>pricing</strong>, or <strong>delivery</strong>?",

  // Chatbot knowledge base
  chatRules: [
    { q: /\b(hi|hello|hey|greetings)\b/i,
      a: "Hello there! 👋 Welcome to AMS WATER. How can I assist you today?" },
    { q: /\b(product|bottle|size|water)\b/i,
      a: "We offer a variety of pure bottled water sizes: <strong>330ml, 500ml, 1L, 1.5L, 5L, and 20L</strong>. Would you like to know more about a specific size?" },
    { q: /\b(price|cost|quote|buy|order)\b/i,
      a: "For pricing and bulk orders, please contact our sales team directly via the <strong>Contact Us</strong> page or WhatsApp us for a quick quote!" },
    { q: /\b(contact|phone|email|location|address|where)\b/i,
      a: "You can reach us at <strong>info@amswater.com</strong> or call <strong>+1 234 567 890</strong>. Our facility is located at 123 Water Street." },
    { q: /\b(delivery|distribute|shipping)\b/i,
      a: "Yes! We have a reliable fleet of delivery vehicles. We offer scheduled and on-demand delivery for homes and businesses." },
    { q: /\b(quality|safe|pure|test|certified)\b/i,
      a: "Safety is our priority. Every bottle undergoes multi-stage filtration, Reverse Osmosis, UV sterilization, and lab testing before release." },
    { q: /\b(thank|thanks)\b/i,
      a: "You're very welcome! Let me know if you need anything else. Stay hydrated! 💧" },
    { q: /\b(bye|goodbye)\b/i,
      a: "Goodbye! Have a wonderful day. Feel free to chat again anytime." }
  ],

  // Elements that animate in on scroll
  revealSelector:
    '.feature-card, .product-card, .pcard, .quality-card, .quality-detail-card, ' +
    '.vmv-card, .testimonial-card, .process-step, .gallery-item, ' +
    '.phone-wrapper, .facility-image-grid img, .contact-info-item'
};

/* ============================================================
   2. HELPERS
   ============================================================ */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const isTouch = () => window.matchMedia('(hover: none)').matches;

/* ============================================================
   3. MODULES
   ============================================================ */

/* --- 3.1 Page Loader (Prevents White Flash) --- */
const Loader = {
  init() {
    
  }
};

/* --- 3.2 Navbar shrink on scroll --- */
const Navbar = {
  el: null,
  init() {
    this.el = qs('.navbar-ams');
    if (!this.el) return;
    window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
    this.onScroll();
  },
  onScroll() {
    this.el.classList.toggle('scrolled', window.scrollY > AMS_CONFIG.navbarShrinkAt);
  }
};

/* --- 3.3 Back to top button --- */
const BackToTop = {
  el: null,
  init() {
    this.el = qs('#backToTop');
    if (!this.el) return;
    window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
    this.el.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
    this.onScroll();
  },
  onScroll() {
    this.el.classList.toggle('visible', window.scrollY > AMS_CONFIG.backToTopAt);
  }
};

/* --- 3.4 Smooth scroll for in-page anchors --- */
const SmoothScroll = {
  init() {
    qsa('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = qs(targetId);
        if (!target) return;

        e.preventDefault();
        const offset = (qs('.navbar-ams')?.offsetHeight || 80) + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }
};

/* --- 3.5 Close mobile nav when a link is tapped --- */
/* --- 3.5 Close mobile nav when a REAL page link is tapped --- */
const MobileNav = {
  init() {
    const collapse = document.querySelector('#mainNav');
    if (!collapse || typeof bootstrap === 'undefined') return;

    const instance = bootstrap.Collapse.getInstance(collapse) || new bootstrap.Collapse(collapse, { toggle: false });

    // 🔑 THE FIX: Explicitly target ONLY page links, IGNORE the dropdown toggle
    const pageLinks = collapse.querySelectorAll('a.nav-link-ams:not(.dropdown-toggle)');
    
    pageLinks.forEach((link) => {
      link.addEventListener('click', () => {
        // Only close if we are on mobile and the menu is currently open
        if (window.innerWidth < 992 && collapse.classList.contains('show')) {
          instance.hide();
        }
      });
    });
  }
};

/* --- 3.6 Animated counters in the hero --- */
const Counters = {
  init() {
    const els = qsa('.stat-number[data-count]');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        this.animate(entry.target, parseInt(entry.target.dataset.count, 10));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    els.forEach((el) => observer.observe(el));
  },
  animate(el, target) {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / AMS_CONFIG.counterDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); 
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }
};

/* --- 3.7 Fade-in on scroll --- */
const ScrollReveal = {
  init() {
    const els = qsa(AMS_CONFIG.revealSelector);
    if (!els.length) return;

    els.forEach((el) => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    els.forEach((el) => observer.observe(el));
  }
};

/* --- 3.8 Dropdown opens on hover (desktop only) --- */
const DropdownHover = {
  init() {
    if (window.innerWidth < 992) return;

    qsa('.dropdown').forEach((dropdown) => {
      const toggle = qs('.dropdown-toggle', dropdown);
      const menu   = qs('.dropdown-menu', dropdown);
      if (!toggle || !menu) return;

      dropdown.addEventListener('mouseenter', () => {
        menu.classList.add('show');
        toggle.setAttribute('aria-expanded', 'true');
      });
      dropdown.addEventListener('mouseleave', () => {
        menu.classList.remove('show');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
};

/* --- 3.9 Phone showcase videos: Lazy load & play only when on screen --- */
const PhoneVideos = {
  init() {
    const videos = document.querySelectorAll('.phone-video');
    if (!videos.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) {
          // Only load the source when visible to save bandwidth/CPU
          if (v.getAttribute('preload') === 'none') {
            v.setAttribute('preload', 'auto');
            v.load(); 
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.5 }); 

    videos.forEach((v) => observer.observe(v));
  }
};

/* --- 3.10 Subtle 3D tilt on hover (Throttled for performance) --- */
const Tilt = {
  init() {
    if (isTouch()) return; // Skip mobile to save battery/CPU

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      let isTicking = false;

      card.addEventListener('mousemove', (e) => {
        if (!isTicking) {
          window.requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            
            card.style.transform = `translateY(-10px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
            isTicking = false;
          });
          isTicking = true;
        }
      });

      card.addEventListener('mouseleave', () => { 
        card.style.transform = ''; 
      });
    });
  }
};

/* --- 3.11 AMS Lumina chatbot --- */
const Chatbot = {
  els: {},
  greeted: false,

  init() {
    const toggle = qs('#chatToggle');
    if (!toggle) return;

    this.els = {
      toggle,
      widget:  toggle.parentElement,
      close:   qs('#chatClose'),
      messages:qs('#chatMessages'),
      input:   qs('#chatInput'),
      send:    qs('#chatSend')
    };

    this.els.toggle.addEventListener('click', () => this.toggle());
    this.els.close.addEventListener('click', () => this.close());
    this.els.send.addEventListener('click', () => this.sendMessage());
    this.els.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });
  },

  toggle() {
    const open = this.els.widget.classList.toggle('is-open');
    if (open) this.els.input.focus();
  },

  close() {
    this.els.widget.classList.remove('is-open');
  },

  sendMessage() {
    const text = this.els.input.value.trim();
    if (!text) return;

    this.addMessage(text, 'user');
    this.els.input.value = '';

    const typing = document.createElement('div');
    typing.className = 'chat-msg bot typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    this.els.messages.appendChild(typing);
    this.scrollToBottom();

    const delay =
      AMS_CONFIG.chatDelayMin +
      Math.random() * (AMS_CONFIG.chatDelayMax - AMS_CONFIG.chatDelayMin);

    setTimeout(() => {
      typing.remove();
      this.addMessage(this.getReply(text), 'bot');
    }, delay);
  },

  addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    // SECURITY: user input is plain text; bot replies can use HTML
    sender === 'user' ? (msg.textContent = text) : (msg.innerHTML = text);
    this.els.messages.appendChild(msg);
    this.scrollToBottom();
  },

  scrollToBottom() {
    this.els.messages.scrollTop = this.els.messages.scrollHeight;
  },

  getReply(input) {
    const rule = AMS_CONFIG.chatRules.find((r) => r.q.test(input));
    return rule ? rule.a : AMS_CONFIG.chatFallback;
  }
};



/* --- 3.12 Instant Page Transitions (Smooth Navigation) --- */
const PageTransitions = {
  init() {
  }
};

/* ============================================================
   4. BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  Loader.init();       // <-- FIXED: Runs immediately when HTML is ready
  Navbar.init();
  BackToTop.init();
  SmoothScroll.init();
  MobileNav.init();
  Counters.init();
  ScrollReveal.init();
  DropdownHover.init();
  PhoneVideos.init();
  Tilt.init();
  Chatbot.init();
  PageTransitions.init(); 

  console.log('%c AMS WATER ✓ ', 'background:#00c8e8;color:#0a1628;font-weight:bold;border-radius:3px;', 'modules loaded');
});