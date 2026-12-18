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

  const updateHorizontalScroll = () => {
    if (!productsSection || !track) return;
    const rect = productsSection.getBoundingClientRect();
    const scrollableDistance = productsSection.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
    const maxTranslate = Math.max(track.scrollWidth - window.innerWidth, 0);
    track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
  };

  window.addEventListener('scroll', updateHorizontalScroll, { passive: true });
  window.addEventListener('resize', updateHorizontalScroll);
  updateHorizontalScroll();
});
