/* ════════════════════════════════════════════════
   YAN LIVING — script.js  (v2 — fixes + mute btn)
════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════
     1. NAVBAR — effet scroll
  ══════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });


  /* ══════════════════════════════════════════
     2. BURGER / MENU MOBILE
  ══════════════════════════════════════════ */
  const burger        = document.getElementById('burger');
  const mobileMenu    = document.getElementById('mobileMenu');
  const mobileClose   = document.getElementById('mobileClose');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const mobLinks      = mobileMenu.querySelectorAll('.mob-link, .mob-cta');

  function openMenu() {
    burger.classList.add('open');
    mobileMenu.classList.add('open');
    mobileBackdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileBackdrop.classList.remove('show');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  });

  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  mobileBackdrop.addEventListener('click', closeMenu);
  mobLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });


  /* ══════════════════════════════════════════
     3. BOUTON MUTE / UNMUTE DE LA VIDÉO
  ══════════════════════════════════════════ */
  const muteBtn    = document.getElementById('muteBtn');
  const heroVideo  = document.querySelector('.hero-video');
  const iconMute   = muteBtn ? muteBtn.querySelector('.icon-mute') : null;
  const iconUnmute = muteBtn ? muteBtn.querySelector('.icon-unmute') : null;

  if (muteBtn && heroVideo) {
    muteBtn.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      // Mise à jour des icônes
      if (heroVideo.muted) {
        iconMute.style.display   = '';
        iconUnmute.style.display = 'none';
        muteBtn.setAttribute('aria-label', 'Activer le son');
      } else {
        iconMute.style.display   = 'none';
        iconUnmute.style.display = '';
        muteBtn.setAttribute('aria-label', 'Couper le son');
      }
    });
  }

  // Autoplay robuste : certains navigateurs bloquent même muted
  if (heroVideo) {
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Vidéo bloquée — on affiche juste le poster sans erreur console
      });
    }
  }

  const mapVideo   = document.querySelector('.map-video');
  const mapPlayBtn = document.getElementById('mapPlayBtn');
  const mapAudioBtn = document.getElementById('mapAudioBtn');
  const mapZoomBtn  = document.getElementById('mapZoomBtn');
  const mapWrapper  = document.querySelector('.map-wrapper');

  if (mapVideo) {
    mapVideo.muted = true;
  }

  if (mapPlayBtn && mapVideo) {
    mapPlayBtn.addEventListener('click', async (event) => {
      event.stopPropagation();
      if (mapVideo.paused) {
        try {
          await mapVideo.play();
          mapPlayBtn.textContent = '❚❚';
          mapPlayBtn.setAttribute('aria-label', 'Mettre la vidéo en pause');
        } catch (error) {
          // Lecture refusée par le navigateur ou pas encore autorisée
        }
      } else {
        mapVideo.pause();
        mapPlayBtn.textContent = '▶';
        mapPlayBtn.setAttribute('aria-label', 'Lire la vidéo');
      }
    });

    mapVideo.addEventListener('click', async () => {
      if (mapVideo.paused) {
        try {
          await mapVideo.play();
          mapPlayBtn.textContent = '❚❚';
          mapPlayBtn.setAttribute('aria-label', 'Mettre la vidéo en pause');
        } catch (error) {
          // Lecture refusée par le navigateur ou pas encore autorisée
        }
      } else {
        mapVideo.pause();
        mapPlayBtn.textContent = '▶';
        mapPlayBtn.setAttribute('aria-label', 'Lire la vidéo');
      }
    });
  }

  if (mapAudioBtn && mapVideo) {
    mapAudioBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      mapVideo.muted = !mapVideo.muted;
      if (mapVideo.muted) {
        mapAudioBtn.textContent = '🔇';
        mapAudioBtn.setAttribute('aria-label', 'Activer le son');
      } else {
        mapAudioBtn.textContent = '🔊';
        mapAudioBtn.setAttribute('aria-label', 'Couper le son');
      }
    });
  }

  if (mapZoomBtn && mapWrapper) {
    mapZoomBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const zoomed = mapWrapper.classList.toggle('zoomed');
      document.body.classList.toggle('zoomed-video', zoomed);
      mapZoomBtn.textContent = zoomed ? '⤫' : '⛶';
      mapZoomBtn.setAttribute('aria-label', zoomed ? 'Réduire le zoom' : 'Zoomer');
    });
    
    // Fermer le zoom avec Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mapWrapper.classList.contains('zoomed')) {
        mapWrapper.classList.remove('zoomed');
        document.body.classList.remove('zoomed-video');
        mapZoomBtn.textContent = '⛶';
        mapZoomBtn.setAttribute('aria-label', 'Zoomer');
      }
    });
    
    // Fermer le zoom si on clique en dehors
    document.addEventListener('click', (e) => {
      if (mapWrapper.classList.contains('zoomed') && !mapWrapper.contains(e.target)) {
        mapWrapper.classList.remove('zoomed');
        document.body.classList.remove('zoomed-video');
        mapZoomBtn.textContent = '⛶';
        mapZoomBtn.setAttribute('aria-label', 'Zoomer');
      }
    });
  }

  const projectButtons = document.querySelectorAll('[data-project]');
  const projectModal = document.getElementById('projectModal');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalSubtitle = document.getElementById('projectModalSubtitle');
  const projectModalBadge = document.getElementById('projectModalBadge');
  const projectModalImage = document.getElementById('projectModalImage');
  const projectModalMeta = document.getElementById('projectModalMeta');
  const projectModalDescription = document.getElementById('projectModalDescription');
  const projectModalOverview = document.getElementById('projectModalOverview');
  const projectModalFeatures = document.getElementById('projectModalFeatures');

  const projectData = {
    cfc: {
      title: 'YAN LIVING CFC',
      subtitle: 'Un projet premium au cœur du Casablanca Finance City',
      badge: 'En cours',
      image: 'https://yanliving.com/wp-content/uploads/2025/07/night-1-700x521.png',
      meta: [
        { label: 'Adresse', value: '07, route El Jadida, Casablanca, Maroc' },
        { label: 'Prix', value: '820 000 MAD - 1,2 million MAD' },
        { label: 'Type', value: 'Haut Standing' },
        { label: 'Surface', value: '120 m²' },
        { label: 'Livraison', value: '22 Novembre 2026' }
      ],
      description: 'Une résidence de standing avec des appartements modernes, une architecture soignée et une localisation idéale pour la vie urbaine à Casablanca.',
      overview: [
        'Adresse stratégique entre California Mall et le quartier Casablanca Finance City.',
        'À 3 minutes du quartier Casablanca Finance City.',
        'À 2 minutes de l’Université Mohammed VI Polytechnique.',
        'À proximité de l’autoroute urbaine de Casablanca.',
        'Cadre de vie moderne, connecté et confortable.'
      ],
      features: ['24x7 Security', 'CCTV', 'Parkings']
    },
    lhermitage: {
      title: 'Yan Living L’Hermitage',
      subtitle: 'Un projet élégant et contemporain à Casablanca',
      badge: 'En cours',
      image: 'https://yanliving.com/wp-content/uploads/2025/07/facade2-scaled-700x521.jpg',
      meta: [
        { label: 'Adresse', value: '07, route El Jadida, Casablanca, Maroc' },
        { label: 'Prix', value: '820 000 MAD - 1,2 million MAD' },
        { label: 'Type', value: 'Haut Standing' },
        { label: 'Surface', value: '120 m²' },
        { label: 'Livraison', value: '22 Novembre 2026' }
      ],
      description: 'Une résidence alliant raffinement et confort, pensée pour offrir un style de vie haut de gamme au cœur de Casablanca.',
      overview: [
        'Emplacement privilégié avec accès facile aux grands axes de la ville.',
        'Proximité de centres commerciaux et de zones d’affaires.',
        'Cadre de vie contemporain et élégant.',
        'Appartement conçus pour un confort haut de gamme.',
        'Espace de vie pensé pour la sérénité et la modernité.'
      ],
      features: ['24x7 Security', 'CCTV', 'Parkings']
    }
  };

  function renderProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;
    projectModalTitle.textContent = data.title;
    projectModalSubtitle.textContent = data.subtitle;
    projectModalBadge.textContent = data.badge;
    projectModalImage.src = data.image;
    projectModalImage.alt = data.title;
    projectModalMeta.innerHTML = data.meta.map(item => `<div><strong>${item.label}</strong><span>${item.value}</span></div>`).join('');
    projectModalDescription.textContent = data.description;
    projectModalOverview.innerHTML = data.overview.map(item => `<li>${item}</li>`).join('');
    projectModalFeatures.innerHTML = data.features.map(item => `<li>${item}</li>`).join('');
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const projectId = button.dataset.project;
      renderProjectModal(projectId);
    });
  });

  projectModalClose.addEventListener('click', closeProjectModal);
  projectModalBackdrop.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  /* ══════════════════════════════════════════
     3b. BROCHURE MODAL
  ══════════════════════════════════════════ */
  const brochureBtn = document.querySelector('[data-brochure]');
  const brochureModal = document.getElementById('brochureModal');
  const brochureModalClose = document.getElementById('brochureModalClose');
  const brochureModalBackdrop = document.getElementById('brochureModalBackdrop');
  const brochureForm = document.getElementById('brochureForm');

  function openBrochureModal() {
    brochureModal.classList.add('open');
    brochureModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBrochureModal() {
    brochureModal.classList.remove('open');
    brochureModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (brochureBtn) {
    brochureBtn.addEventListener('click', openBrochureModal);
  }

  brochureModalClose.addEventListener('click', closeBrochureModal);
  brochureModalBackdrop.addEventListener('click', closeBrochureModal);
  
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && brochureModal.classList.contains('open')) {
      closeBrochureModal();
    }
  });

  if (brochureForm) {
    brochureForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(brochureForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone');
      const project = formData.get('project');
      
      // Affiche un message de confirmation
      alert(`Merci ${name}! Vous allez recevoir la brochure à ${email}`);
      brochureForm.reset();
      closeBrochureModal();
    });
  }


  const reveals = document.querySelectorAll('.reveal');

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Stagger par ordre dans le parent
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 90);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObs.observe(el));


  /* ══════════════════════════════════════════
     5. COMPTEUR ANIMÉ (stats)
  ══════════════════════════════════════════ */
  const statNums = document.querySelectorAll('.stat-num[data-target]');

  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el     = entry.target;
      const target = +el.dataset.target;
      const dur    = 1800;
      const start  = performance.now();

      const tick = (now) => {
        const t      = Math.min((now - start) / dur, 1);
        const eased  = 1 - Math.pow(1 - t, 3); // ease-out cubic
        el.textContent = Math.round(eased * target);
        if (t < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObs.observe(el));


  /* ══════════════════════════════════════════
     6. LIEN NAV ACTIF AU SCROLL
  ══════════════════════════════════════════ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeObs.observe(s));


  /* ══════════════════════════════════════════
     7. SMOOTH SCROLL (fallback navigateurs anciens)
  ══════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        // Offset pour la navbar fixe
        const navH   = navbar ? navbar.offsetHeight : 80;
        const top    = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ══════════════════════════════════════════
     8. FORMULAIRE DE CONTACT
  ══════════════════════════════════════════ */
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn      = form.querySelector('button[type="submit"]');
      const btnText  = btn.querySelector('.btn-text');
      const btnLoad  = btn.querySelector('.btn-loading');

      // État chargement
      btnText.style.display = 'none';
      btnLoad.style.display = 'inline-flex';
      btn.disabled = true;

      // Simulation envoi (remplacer par votre fetch réel)
      await new Promise(resolve => setTimeout(resolve, 1800));

      // Succès
      btnLoad.style.display = 'none';
      btn.style.background  = '#25d366';
      btn.style.color       = '#fff';
      btnText.textContent   = '✓ Message envoyé !';
      btnText.style.display = '';

      setTimeout(() => {
        btn.style.background = '';
        btn.style.color      = '';
        btnText.textContent  = 'Envoyer →';
        btn.disabled         = false;
        form.reset();
      }, 3500);
    });
  }


  /* ══════════════════════════════════════════
     9. GALERIE — pause au survol (CSS gère déjà,
        mais on garde pour compatibilité)
  ══════════════════════════════════════════ */
  const track = document.querySelector('.gallery-track');
  if (track) {
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  }

});