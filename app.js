const smoothScroll = (target) => {
  const element = document.querySelector(target);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.pageYOffset - 70;
  window.scrollTo({ top, behavior: 'smooth' });
};

const nav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = link.getAttribute('href');
    const dataTarget = link.dataset.target;

    if (dataTarget === 'services') {
      event.preventDefault();
      openServicesOverlay();
      return;
    }

    if (target.startsWith('#')) {
      event.preventDefault();
      smoothScroll(target);
    }
  });
});

const handleNavState = () => {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 40);

  const sections = document.querySelectorAll('main section');
  let activeId = 'top';

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.35 && rect.bottom >= window.innerHeight * 0.35) {
      activeId = `#${section.id}`;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === activeId);
  });
};

document.addEventListener('scroll', handleNavState, { passive: true });
window.addEventListener('load', handleNavState);

const overlay = document.getElementById('services-overlay');
const serviceModal = document.getElementById('service-modal');
const serviceModalTitle = document.querySelector('.service-modal-title');
const serviceModalBody = document.querySelector('.service-modal-body');
const closeOverlayButton = document.querySelector('.services-close');
const closeModalButton = document.querySelector('.service-modal-close');

const serviceDetails = {
  sora: {
    title: 'AI Sora Video Creation',
    description: 'Scene-by-scene prompt engineering that blends cinematic camera moves, sound design, and branded overlays. Each deliverable includes hook variants and aspect ratios tuned for your platforms.'
  },
  promo: {
    title: 'Social Media Promo Videos',
    description: 'Platform-native edits paced for retention, featuring trending sound selection, motion captions, and CTA frames that drive clicks and comments.'
  },
  ads: {
    title: 'Cinematic Ad Content',
    description: 'Trailer-style ads with hero shots, typography overlays, and retargeting hooks designed to support launches, events, and limited offers.'
  },
  story: {
    title: 'Brand Storytelling Videos',
    description: 'Narrative arcs that unpack your origin, impact, and mission. Perfect for crowdfunding, investor decks, and brand-about pages.'
  }
};

const openServicesOverlay = () => {
  if (!overlay) return;
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    overlay.focus?.();
  }, 0);
};

const closeServicesOverlay = () => {
  if (!overlay) return;
  overlay.setAttribute('aria-hidden', 'true');
  closeServiceModal();
  document.body.style.overflow = '';
};

const openServiceModal = (serviceKey) => {
  const details = serviceDetails[serviceKey];
  if (!details || !serviceModal || !serviceModalTitle || !serviceModalBody) return;

  serviceModalTitle.textContent = details.title;
  serviceModalBody.textContent = details.description;
  serviceModal.setAttribute('aria-hidden', 'false');
};

const closeServiceModal = () => {
  if (!serviceModal) return;
  serviceModal.setAttribute('aria-hidden', 'true');
};

closeOverlayButton?.addEventListener('click', closeServicesOverlay);
closeModalButton?.addEventListener('click', closeServiceModal);

overlay?.addEventListener('click', (event) => {
  if (event.target === overlay) {
    closeServicesOverlay();
  }
});

serviceModal?.addEventListener('click', (event) => {
  if (event.target === serviceModal) {
    closeServiceModal();
  }
});

const overlayCards = overlay?.querySelectorAll('[data-service]') ?? [];
overlayCards.forEach((card) => {
  card.addEventListener('click', () => {
    const key = card.getAttribute('data-service');
    openServiceModal(key);
  });
});

const form = document.querySelector('.lead-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';

  // Fake submission - integrate with actual endpoint if desired
  setTimeout(() => {
    form.reset();
    submitButton.disabled = false;
    submitButton.textContent = 'Send Brief';
    const accessFlash = document.querySelector('.access-flash');
    if (accessFlash) {
      accessFlash.classList.add('flash-active');
      setTimeout(() => accessFlash.classList.remove('flash-active'), 900);
    }
    alert('Brief received! Expect a response within 24 hours.');
  }, 1200);
});

const bootSequence = document.querySelector('.boot-sequence');
if (bootSequence) {
  bootSequence.addEventListener('animationend', () => {
    bootSequence.style.display = 'none';
  }, { once: true });
}

const revealOnScroll = () => {
  const elements = document.querySelectorAll('.service-card, .portfolio-item, section h2, section p');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  elements.forEach((element) => {
    element.classList.add('will-animate');
    observer.observe(element);
  });
};

if ('IntersectionObserver' in window) {
  revealOnScroll();
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeServiceModal();
    closeServicesOverlay();
  }
});
