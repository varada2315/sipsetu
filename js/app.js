// SIP SETU Interactive Application Logic - Gamified 3D Flavour Arcade Showcase

const FLAVOURS_KEYS = ['cola', 'lemon', 'strawberry', 'mango', 'orange', 'jeera'];

const FLAVOURS_DATA = {
  cola: {
    id: 'cola',
    name: 'Classic Cola',
    price: 25,
    tag: 'FEEL THE FIZZ',
    desc: 'Timeless, crisp, and bold. Infused with natural cola spice and micro-bubbles for an irresistible refreshing kick.',
    taste: 'Rich & Bold Cola',
    served: 'Ice Cold (4°C)',
    img: 'assets/images/classic_cola_hd.png',
    glowColor: 'radial-gradient(circle, rgba(62, 39, 35, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#0c3830'
  },
  lemon: {
    id: 'lemon',
    name: 'Lemon Soda',
    price: 25,
    tag: 'ZESTY & CRISP',
    desc: 'Tangy real citrus lemon juice mixed with sparkling soda. Perfectly balanced sweet-and-sour sparkle for hot afternoons.',
    taste: 'Citrus Zest Sparkle',
    served: 'Chilled with Mint',
    img: 'assets/images/lemon_soda_hd.png',
    glowColor: 'radial-gradient(circle, rgba(46, 125, 50, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#2E7D32'
  },
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry Blast',
    price: 25,
    tag: 'BERRY DELIGHT',
    desc: 'Sweet orchard strawberry flavor packed with fruity aroma and lively carbonation for a joyful, refreshing sip.',
    taste: 'Fruity Berry Soda',
    served: 'Chilled Ice Can',
    img: 'assets/images/strawberry_blast_hd.png',
    glowColor: 'radial-gradient(circle, rgba(194, 24, 91, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#D81B60'
  },
  mango: {
    id: 'mango',
    name: 'Mango Delight',
    price: 25,
    tag: 'TROPICAL PARADISE',
    desc: 'Rich Alphonso mango fruit essence combined with light sparkle. Summer sunshine in every single sip.',
    taste: 'Juicy Mango Nectar',
    served: 'Super Chilled',
    img: 'assets/images/mango_delight_hd.png',
    glowColor: 'radial-gradient(circle, rgba(230, 81, 0, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#EF6C00'
  },
  orange: {
    id: 'orange',
    name: 'Orange Burst',
    price: 25,
    tag: 'SUNNY CITRUS',
    desc: 'Bright, zesty orange punch filled with citrus vitamin vibe and energetic fizzy bubbles.',
    taste: 'Zesty Citrus Punch',
    served: 'Iced Glass',
    img: 'assets/images/orange_burst_hd.png',
    glowColor: 'radial-gradient(circle, rgba(245, 124, 0, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#F57C00'
  },
  jeera: {
    id: 'jeera',
    name: 'Jeera Masala',
    price: 25,
    tag: 'DESI SPICE PUNCH',
    desc: 'Traditional roasted cumin, black salt, and digestives blended into a refreshing fizzy masala beverage.',
    taste: 'Cumin Spice Punch',
    served: 'After Meals (Chilled)',
    img: 'assets/images/jeera_masala_hd.png',
    glowColor: 'radial-gradient(circle, rgba(78, 52, 46, 0.35) 0%, rgba(255,255,255,0) 70%)',
    btnColor: '#5D4037'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const demoModal = document.getElementById('demoModal');
  const requestDemoModal = document.getElementById('requestDemoModal');
  const floatingWhatsappBtn = document.getElementById('floatingWhatsappBtn');

  let activeIndex = 0;

  // Gamified Stage Elements
  const stageTag = document.getElementById('stageTag');
  const stageName = document.getElementById('stageName');
  const stageDesc = document.getElementById('stageDesc');
  const stageTaste = document.getElementById('stageTaste');
  const stageServed = document.getElementById('stageServed');
  const stagePrice = document.getElementById('stagePrice');
  const stageImg = document.getElementById('stageImg');
  const flavourGlowRing = document.getElementById('flavourGlowRing');
  const btnGetNow = document.getElementById('btnGetNow');
  const flavourTabBtns = document.querySelectorAll('.flavour-tab-btn');
  const stagePrevBtn = document.getElementById('stagePrevBtn');
  const stageNextBtn = document.getElementById('stageNextBtn');
  const btnSurpriseSpin = document.getElementById('btnSurpriseSpin');

  function updateFlavourStage(index) {
    if (index < 0) index = FLAVOURS_KEYS.length - 1;
    if (index >= FLAVOURS_KEYS.length) index = 0;
    activeIndex = index;
    const key = FLAVOURS_KEYS[activeIndex];
    const data = FLAVOURS_DATA[key];
    if (!data) return;

    // Update active tab button
    flavourTabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.flavour === key);
    });

    // Animate stage image pop
    if (stageImg) {
      stageImg.classList.remove('pop-anim');
      void stageImg.offsetWidth; // trigger reflow
      stageImg.src = data.img;
      stageImg.alt = `${data.name} Can`;
      stageImg.classList.add('pop-anim');
    }

    // Update stage text content
    if (stageTag) stageTag.textContent = data.tag;
    if (stageName) stageName.textContent = data.name;
    if (stageDesc) stageDesc.textContent = data.desc;
    if (stageTaste) stageTaste.textContent = data.taste;
    if (stageServed) stageServed.textContent = data.served;
    if (stagePrice) stagePrice.textContent = `₹${data.price} per Can`;

    // Update background glow ring
    if (flavourGlowRing) {
      flavourGlowRing.style.background = data.glowColor;
    }

    // Update Get Now button accent color
    if (btnGetNow) {
      btnGetNow.style.backgroundColor = data.btnColor;
    }
  }

  // Flavour Tab Click Event Handlers
  flavourTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const flavourKey = btn.dataset.flavour;
      const idx = FLAVOURS_KEYS.indexOf(flavourKey);
      if (idx !== -1) updateFlavourStage(idx);
    });
  });

  // Navigation Arrows Event Handlers
  if (stagePrevBtn) {
    stagePrevBtn.addEventListener('click', () => {
      updateFlavourStage(activeIndex - 1);
    });
  }

  if (stageNextBtn) {
    stageNextBtn.addEventListener('click', () => {
      updateFlavourStage(activeIndex + 1);
    });
  }

  // Gamified "Surprise Me!" Slot Machine Wheel Spinner
  if (btnSurpriseSpin) {
    btnSurpriseSpin.addEventListener('click', () => {
      btnSurpriseSpin.classList.add('spinning');
      let spinCount = 0;
      const maxSpins = 12;
      const spinInterval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * FLAVOURS_KEYS.length);
        updateFlavourStage(randomIndex);
        spinCount++;
        if (spinCount >= maxSpins) {
          clearInterval(spinInterval);
          btnSurpriseSpin.classList.remove('spinning');
        }
      }, 70);
    });
  }

  // Get Now WhatsApp Trigger
  if (btnGetNow) {
    btnGetNow.addEventListener('click', () => {
      const key = FLAVOURS_KEYS[activeIndex];
      const data = FLAVOURS_DATA[key];
      const orderText = `*New SIP SETU Order Request*%0A%0A*Beverage:* ${data.name}%0A*Price:* ₹${data.price}%0A%0AHello! I scanned your shop QR code and would like to order ${data.name}.`;
      window.open(`https://wa.me/918766432100?text=${orderText}`, '_blank');
    });
  }

  // Floating & Bottom Nav WhatsApp Quick Action Button
  const mobNavOrder = document.getElementById('mobNavOrder');
  const triggerWhatsappOrder = () => {
    const key = FLAVOURS_KEYS[activeIndex];
    const data = FLAVOURS_DATA[key];
    const message = `*Hello SIP SETU*%0AI would like to order ${data ? data.name : 'Beverages'} via WhatsApp.`;
    window.open(`https://wa.me/918766432100?text=${message}`, '_blank');
  };

  if (floatingWhatsappBtn) {
    floatingWhatsappBtn.addEventListener('click', triggerWhatsappOrder);
  }

  if (mobNavOrder) {
    mobNavOrder.addEventListener('click', triggerWhatsappOrder);
  }

  // Mobile Menu Toggle & Auto Close on Click
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Mobile Bottom Nav Active State Highlighter on Scroll
  const sections = document.querySelectorAll('section[id], header[id]');
  const mobNavItems = document.querySelectorAll('.mobile-bottom-nav .mobile-nav-item[href]');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = '#' + section.getAttribute('id');
      }
    });

    mobNavItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === current) {
        item.classList.add('active');
      }
    });
  });

  // Scroll Reveal Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
  });

  // Distributor Section 1-Card-At-A-Time Showcase Switcher
  const distCards = document.querySelectorAll('.distributor-card[data-dist-card]');
  const distTabs = document.querySelectorAll('.dist-step-tab');
  const distDots = document.querySelectorAll('.dist-dot');
  const distPrevBtn = document.getElementById('distPrevBtn');
  const distNextBtn = document.getElementById('distNextBtn');
  let activeDistIndex = 0;

  const updateDistributorShowcase = (index) => {
    activeDistIndex = (index + distCards.length) % distCards.length;

    distCards.forEach((card, i) => {
      if (i === activeDistIndex) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    distTabs.forEach((tab, i) => {
      if (i === activeDistIndex) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    distDots.forEach((dot, i) => {
      if (i === activeDistIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  if (distPrevBtn) {
    distPrevBtn.addEventListener('click', () => updateDistributorShowcase(activeDistIndex - 1));
  }

  if (distNextBtn) {
    distNextBtn.addEventListener('click', () => updateDistributorShowcase(activeDistIndex + 1));
  }

  distTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const step = parseInt(tab.dataset.step, 10);
      updateDistributorShowcase(step);
    });
  });

  distDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const step = parseInt(dot.dataset.dot, 10);
      updateDistributorShowcase(step);
    });
  });
});
