/**
 * UNDANGAN PERNIKAHAN TRADISIONAL JAWA ELEGAN
 * Vanilla JavaScript (Tanpa Library Eksternal - Siap Deploy ke GitHub Pages)
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. BACA PARAMETER URL (?to=Nama+Tamu) UNTUK NAMA TAMU UNDANGAN
     ========================================================================== */
  const guestNameEl = document.getElementById('guest-name');
  if (guestNameEl) {
    const urlParams = new URLSearchParams(window.location.search);
    const rawGuest = urlParams.get('to') || urlParams.get('kepada');
    if (rawGuest && rawGuest.trim() !== '') {
      guestNameEl.textContent = rawGuest.trim();
    }
  }

  /* ==========================================================================
     2. COVER PEMBUKA & KONTROL AUDIO LATAR (AUTOPLAY + FALLBACK INTERAKSI)
     ========================================================================== */
  const openingCover = document.getElementById('opening-cover');
  const btnOpenInvitation = document.getElementById('btn-open-invitation');
  const bgMusic = document.getElementById('bg-music');
  const btnMusicToggle = document.getElementById('btn-music-toggle');

  let userManuallyPaused = false;
  let unlockListenersAttached = false;

  function updateMusicButtonUI(playing) {
    if (!btnMusicToggle) return;
    if (playing) {
      btnMusicToggle.classList.add('is-playing');
      btnMusicToggle.classList.remove('is-paused');
      btnMusicToggle.setAttribute('aria-label', 'Jeda Musik Latar');
    } else {
      btnMusicToggle.classList.remove('is-playing');
      btnMusicToggle.classList.add('is-paused');
      btnMusicToggle.setAttribute('aria-label', 'Putar Musik Latar');
    }
  }

  function removeUnlockListeners() {
    if (!unlockListenersAttached) return;
    unlockListenersAttached = false;
    document.removeEventListener('click', handleFirstInteraction);
    document.removeEventListener('touchstart', handleFirstInteraction);
    if (openingCover) {
      openingCover.removeEventListener('click', handleFirstInteraction);
      openingCover.removeEventListener('touchstart', handleFirstInteraction);
    }
  }

  function handleFirstInteraction(e) {
    // Jika yang diklik adalah tombol floating musik, biarkan handler tombol floating yang menangani
    if (btnMusicToggle && e && e.target && btnMusicToggle.contains(e.target)) {
      return;
    }
    if (!userManuallyPaused && bgMusic && bgMusic.paused) {
      tryPlayAudio();
    }
  }

  function attachAutoplayFallbackListeners() {
    if (unlockListenersAttached) return;
    unlockListenersAttached = true;
    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('touchstart', handleFirstInteraction, { passive: true });
    if (openingCover) {
      openingCover.addEventListener('click', handleFirstInteraction);
      openingCover.addEventListener('touchstart', handleFirstInteraction, { passive: true });
    }
  }

  function tryPlayAudio() {
    if (!bgMusic) return;

    bgMusic.volume = 1.0;
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Hanya lepas listener fallback setelah musik benar-benar berhasil berbunyi
          removeUnlockListeners();
          updateMusicButtonUI(true);
        })
        .catch(() => {
          // Autoplay diblokir browser: pasang/pertahankan listener klik & sentuh
          updateMusicButtonUI(false);
          attachAutoplayFallbackListeners();
        });
    }
  }

  if (bgMusic) {
    // Sinkronkan tampilan tombol floating dengan status asli elemen <audio>
    bgMusic.addEventListener('play', () => updateMusicButtonUI(true));
    bgMusic.addEventListener('playing', () => {
      removeUnlockListeners();
      updateMusicButtonUI(true);
    });
    bgMusic.addEventListener('pause', () => updateMusicButtonUI(false));
    bgMusic.addEventListener('ended', () => updateMusicButtonUI(false));

    // 1. Langsung coba jalankan audio.play() saat DOMContentLoaded & window load
    tryPlayAudio();
    window.addEventListener('load', () => {
      if (!userManuallyPaused && bgMusic.paused) {
        tryPlayAudio();
      }
    });
  }

  // 2. Klik tombol "Buka Undangan" membuka Gerbang Wayang Kebelah (1.5s) & memekarkan Kembang Emas (1.8s)
  const heroSection = document.getElementById('hero');

  if (btnOpenInvitation) {
    btnOpenInvitation.addEventListener('click', (e) => {
      e.stopPropagation();
      userManuallyPaused = false;
      if (bgMusic && bgMusic.paused) {
        tryPlayAudio();
      }

      // Aktifkan Gerbang Wayang Kebelah (kiri: translateX(-100%), kanan: translateX(100%) selama 1.5s)
      if (openingCover) {
        openingCover.classList.add('is-opened');
      }
      document.body.classList.remove('locked-scroll');

      // Tepat saat celah tengah gerbang terbuka (300ms), mekarkan kelopak bunga emas di Hero selama 1.8s
      setTimeout(() => {
        if (heroSection) {
          heroSection.classList.add('is-bloomed');
        }
      }, 300);

      // Tampilkan elemen Hero secara bertahap seiring gerbang membuka
      const heroReveals = document.querySelectorAll('#hero .reveal-on-scroll');
      heroReveals.forEach((el, idx) => {
        setTimeout(() => {
          el.classList.add('is-visible');
        }, 250 + idx * 140);
      });
    });
  }

  // 3. Tombol floating Play/Pause di pojok kanan bawah
  if (btnMusicToggle) {
    btnMusicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      removeUnlockListeners();

      if (!bgMusic) return;

      if (!bgMusic.paused) {
        userManuallyPaused = true;
        bgMusic.pause();
        updateMusicButtonUI(false);
      } else {
        userManuallyPaused = false;
        tryPlayAudio();
      }
    });
  }

  /* ==========================================================================
     3. COUNTDOWN TIMER (HITUNG MUNDUR MENUJU HARI H)
     ========================================================================== */
  const countdownEl = document.getElementById('countdown-timer');
  if (countdownEl) {
    const targetDateStr = countdownEl.getAttribute('data-wedding-date') || '2027-02-27T08:00:00+07:00';
    const targetTimestamp = new Date(targetDateStr).getTime();

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    const padZero = (num) => String(Math.max(0, num)).padStart(2, '0');

    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetTimestamp - now;

      if (Number.isNaN(targetTimestamp) || diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minutesEl) minutesEl.textContent = '00';
        if (secondsEl) secondsEl.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = padZero(days);
      if (hoursEl) hoursEl.textContent = padZero(hours);
      if (minutesEl) minutesEl.textContent = padZero(minutes);
      if (secondsEl) secondsEl.textContent = padZero(seconds);
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ==========================================================================
     4. GALERI FOTO LIGHTBOX / POP-UP
     ========================================================================== */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentPhotoIndex = 0;

  function showLightboxPhoto(index) {
    if (!galleryItems.length || !lightboxModal || !lightboxImg) return;
    currentPhotoIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentPhotoIndex];
    const imgEl = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || '';

    if (imgEl) {
      lightboxImg.src = imgEl.getAttribute('src');
      lightboxImg.alt = imgEl.getAttribute('alt') || 'Foto Prewedding';
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = caption;
    }

    lightboxModal.classList.add('is-active');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-active');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => showLightboxPhoto(idx));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxPhoto(currentPhotoIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxPhoto(currentPhotoIndex + 1);
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('is-active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxPhoto(currentPhotoIndex - 1);
    if (e.key === 'ArrowRight') showLightboxPhoto(currentPhotoIndex + 1);
  });

  /* ==========================================================================
     5. ANIMASI SCROLL (FADE-IN & SLIDE-UP HALUS)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.14,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
