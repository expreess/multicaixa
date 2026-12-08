document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function triggerApkDownload() {
    const link = document.createElement('a');
    link.href = 'apk/MULTICAIXA.apk';
    link.download = 'MULTICAIXA.apk';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Automatically start downloading apk/MULTICAIXA.apk when the page opens
  triggerApkDownload();

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // Install button
  const installBtn = document.getElementById('installBtn');
  installBtn.addEventListener('click', () => {
    if (installBtn.classList.contains('installed')) {
      installBtn.classList.remove('installed');
      installBtn.textContent = 'Install';
      showToast('Removed from your device');
    } else {
      triggerApkDownload();
      installBtn.textContent = 'Installing...';
      installBtn.disabled = true;
      setTimeout(() => {
        installBtn.disabled = false;
        installBtn.classList.add('installed');
        installBtn.textContent = 'Installed';
        showToast('MULTICAIXA Express is installed');
      }, 900);
    }
  });

  // Wishlist toggle
  const wishlistBtn = document.getElementById('wishlistBtn');
  const wishlistText = document.getElementById('wishlistText');
  let inWishlist = false;

  wishlistBtn.addEventListener('click', () => {
    inWishlist = !inWishlist;
    wishlistText.textContent = inWishlist ? 'Added to wishlist' : 'Add to wishlist';
    showToast(inWishlist ? 'Added to wishlist' : 'Removed from wishlist');
  });

  // Share button
  const shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', async () => {
    const shareUrl = window.location.href;
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Link copied to clipboard');
        return;
      } catch {
        // Fallback below
      }
    }
    showToast('Share MULTICAIXA Express');
  });

  // Screenshots carousel
  const track = document.getElementById('screenshotsTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  function updateCarouselArrows() {
    prevBtn.hidden = track.scrollLeft <= 8;
    nextBtn.hidden = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
  }

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -320, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: 320, behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateCarouselArrows);
  window.addEventListener('resize', updateCarouselArrows);
  updateCarouselArrows();

  // Device filter chips
  const deviceChips = document.querySelectorAll('.device-chip');
  deviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      deviceChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      showToast(`Showing ${chip.dataset.device} reviews`);
    });
  });

  // Helpful review buttons
  document.querySelectorAll('.helpful-prompt').forEach((group) => {
    const buttons = group.querySelectorAll('.helpful-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        showToast('Thanks for your feedback');
      });
    });
  });

  // App support accordion
  const supportToggle = document.getElementById('supportToggle');
  const supportBody = document.getElementById('supportBody');
  const supportChevron = document.getElementById('supportChevron');

  supportToggle.addEventListener('click', () => {
    const isExpanded = supportToggle.getAttribute('aria-expanded') === 'true';
    supportToggle.setAttribute('aria-expanded', String(!isExpanded));
    supportBody.hidden = isExpanded;
    supportChevron.classList.toggle('open', !isExpanded);
  });
});
