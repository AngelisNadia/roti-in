document.addEventListener('DOMContentLoaded', () => {
  const navbarPill = document.getElementById('navbar-pill');

  const syncNavbar = () => {
    if (!navbarPill) return;
    const scrolled = window.scrollY > 36;
    navbarPill.classList.toggle('bg-white', !scrolled);
    navbarPill.classList.toggle('bg-white/80', scrolled);
    navbarPill.classList.toggle('backdrop-blur-md', scrolled);
    navbarPill.classList.toggle('shadow-lg', scrolled);
  };

  syncNavbar();
  window.addEventListener('scroll', syncNavbar, { passive: true });

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Responsif Saat Disentuh (Mobile/Touch) & Pointer Hover (Desktop)
  document.querySelectorAll('.touch-card').forEach((el) => {
    el.addEventListener(
      'touchstart',
      () => {
        el.classList.add('is-touched');
      },
      { passive: true }
    );
    el.addEventListener('touchend', () => {
      setTimeout(() => el.classList.remove('is-touched'), 260);
    });
  });

  if (!window.matchMedia('(pointer: coarse)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // Switcher Tools
  const toolDetails = {
    figma: {
      desc: '12+ layar Hi-Fi, Design System Plus Jakarta Sans & #18372A.',
      tags: ['Design System', 'Hi-Fi Mockup'],
    },
    figjam: {
      desc: 'Pemetaan User Flow dine-in & struktur navigasi aplikasi.',
      tags: ['User Flow', 'IA'],
    },
  };

  const toolCards = document.querySelectorAll('.tool-card');
  const detailPanel = document.getElementById('tool-detail-panel');
  const detailDesc = document.getElementById('tool-detail-desc');
  const detailTags = document.getElementById('tool-detail-tags');

  toolCards.forEach((card) => {
    card.addEventListener('click', () => {
      const data = toolDetails[card.dataset.tool];
      if (!data) return;

      toolCards.forEach((item) => {
        const active = item === card;
        const ind = item.querySelector('.tool-indicator');
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
        item.classList.toggle('border-[#18372A]', active);
        item.classList.toggle('border-stone-200', !active);
        ind.classList.toggle('bg-[#18372A]', active);
        ind.classList.toggle('text-white', active);
        ind.classList.toggle('text-transparent', !active);
      });

      detailPanel.classList.add('panel-updating');
      setTimeout(() => {
        detailDesc.textContent = data.desc;
        detailTags.innerHTML = data.tags
          .map(
            (t) =>
              `<span class="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-semibold text-stone-700">${t}</span>`
          )
          .join('');
        detailPanel.classList.remove('panel-updating');
      }, 120);
    });
  });

  // Switcher Tab Ideate
  const ideateData = {
    lofi: {
      title: 'Low-Fidelity Sketches',
      url: 'https://www.figma.com/proto/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=185-1288&t=cnNgS52lwN7wrZby-1',
    },
    userflow: {
      title: 'User Flow',
      url: 'https://www.figma.com/design/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=185-1138&t=cnNgS52lwN7wrZby-1',
    },
    uikit: {
      title: 'UI Kit & Desain Sistem',
      url: 'https://www.figma.com/design/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=174-735&t=cnNgS52lwN7wrZby-1',
    },
  };

  const ideateTabs = document.querySelectorAll('.ideate-tab');
  const ideateTitle = document.getElementById('ideate-preview-title');
  const ideateIframe = document.getElementById('ideate-figma-iframe');

  ideateTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = ideateData[tab.dataset.ideate];
      if (!data) return;

      ideateTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.classList.toggle('bg-[#18372A]', active);
        item.classList.toggle('text-white', active);
        item.classList.toggle('text-stone-600', !active);
      });

      ideateTitle.textContent = data.title;
      ideateIframe.src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(data.url)}`;
    });
  });

  // Lightbox Foto Dokumentasi Testing
  const openTestPhoto = document.getElementById('open-test-photo');
  const closeTestPhoto = document.getElementById('close-test-photo');
  const testPhotoModal = document.getElementById('test-photo-modal');

  if (openTestPhoto && closeTestPhoto && testPhotoModal) {
    const toggleModal = (show) => {
      testPhotoModal.classList.toggle('hidden', !show);
      testPhotoModal.classList.toggle('flex', show);
      document.body.classList.toggle('overflow-hidden', show);
    };

    openTestPhoto.addEventListener('click', () => toggleModal(true));
    closeTestPhoto.addEventListener('click', () => toggleModal(false));
    testPhotoModal.addEventListener('click', (e) => {
      if (e.target === testPhotoModal) toggleModal(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !testPhotoModal.classList.contains('hidden')) {
        toggleModal(false);
      }
    });
  }
});