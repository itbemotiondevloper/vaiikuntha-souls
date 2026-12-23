document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('appointmentForm');
  const statusEl = document.getElementById('formStatus');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const updateHeader = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      statusEl.textContent = `Thank you, ${name}. Our concierge will reach out shortly to confirm your private viewing.`;
      form.reset();
    });
  }

  const productsSection = document.getElementById('products');
  const track = document.getElementById('productsTrack');

  const collectionsSection = document.getElementById('collections');
  const collectionTabs = document.querySelectorAll('.collection-tab');
  const stageImg = document.getElementById('collectionStageImg');
  let activeCollectionIdx = 0;

  const activateTab = (index) => {
    if (!collectionTabs[index] || !stageImg) return;
    if (index === activeCollectionIdx && stageImg.getAttribute('src') === collectionTabs[index].getAttribute('data-img')) {
      return;
    }
    activeCollectionIdx = index;
    collectionTabs.forEach((t, i) => t.classList.toggle('active', i === index));
    const nextSrc = collectionTabs[index].getAttribute('data-img');
    const nextAlt = collectionTabs[index].getAttribute('data-alt');
    if (nextSrc) {
      stageImg.src = nextSrc;
      stageImg.alt = nextAlt || '';
    }
  };

  if (collectionTabs.length && stageImg) {
    collectionTabs.forEach((tab, idx) => {
      tab.addEventListener('mouseenter', () => activateTab(idx));
      tab.addEventListener('click', () => activateTab(idx));
    });
  }

  let ticking = false;
  const updateScrollAnimations = () => {
    ticking = false;

    if (collectionsSection && collectionTabs.length) {
      const cRect = collectionsSection.getBoundingClientRect();
      const cScrollable = collectionsSection.offsetHeight - window.innerHeight;
      if (cScrollable > 0 && cRect.top <= 0 && cRect.bottom >= window.innerHeight) {
        const cProgress = Math.min(Math.max(-cRect.top / cScrollable, 0), 0.999);
        const idx = Math.floor(cProgress * collectionTabs.length);
        activateTab(idx);
      }
    }

    if (productsSection && track) {
      const rect = productsSection.getBoundingClientRect();
      const scrollableDistance = productsSection.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
        const maxTranslate = Math.max(track.scrollWidth - window.innerWidth, 0);
        track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
      }
    }
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollAnimations);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateScrollAnimations);
  updateScrollAnimations();
});
