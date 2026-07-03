document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.l-header-menuBtn');
  const nav = document.querySelector('.l-header-nav');
  const pagetop = document.querySelector('.l-footer-pagetop');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.classList.toggle('is-open');
      nav.classList.toggle('is-open', isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('is-open');
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  if (pagetop) {
    pagetop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const slider = document.querySelector('[data-slider]');
  if (slider) {
    const prevBtn = slider.querySelector('[data-slider-prev]');
    const nextBtn = slider.querySelector('[data-slider-next]');

    const handleSlide = () => {
      // 単一スライドのため UI のみ（将来の拡張用）
    };

    prevBtn?.addEventListener('click', handleSlide);
    nextBtn?.addEventListener('click', handleSlide);
  }
});
