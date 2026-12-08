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
      installBtn.textContent = 'Instalar';
      showToast('Removida do seu dispositivo');
    } else {
      triggerApkDownload();
      installBtn.textContent = 'A instalar...';
      installBtn.disabled = true;
      setTimeout(() => {
        installBtn.disabled = false;
        installBtn.classList.add('installed');
        installBtn.textContent = 'Instalada';
        showToast('MULTICAIXA Express está instalada');
      }, 900);
    }
  });

  // Wishlist toggle
  const wishlistBtn = document.getElementById('wishlistBtn');
  const wishlistText = document.getElementById('wishlistText');
  let inWishlist = false;

  wishlistBtn.addEventListener('click', () => {
    inWishlist = !inWishlist;
    wishlistText.textContent = inWishlist ? 'Adicionada à lista de desejos' : 'Adicionar à lista de desejos';
    showToast(inWishlist ? 'Adicionada à lista de desejos' : 'Removida da lista de desejos');
  });

  // Share button
  const shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', async () => {
    const shareUrl = window.location.href;
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Ligação copiada para a área de transferência');
        return;
      } catch {
        // Fallback below
      }
    }
    showToast('Partilhar MULTICAIXA Express');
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
      showToast(`A mostrar críticas de ${chip.dataset.device}`);
    });
  });

  // Helpful review buttons
  document.querySelectorAll('.helpful-prompt').forEach((group) => {
    const buttons = group.querySelectorAll('.helpful-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        showToast('Obrigado pelo seu feedback');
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
