/**
 * ==============================================================================
 * WEDDING INVITATION DOM ENGINE & INTERACTION LOGIC (js/script.js)
 * ==============================================================================
 * Tự động đọc dữ liệu từ WEDDING_CONFIG (js/config.js) và render vào HTML.
 * Không hardcode bất kỳ văn bản nào trong DOM.
 * ============================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Kiểm tra cấu hình
  if (typeof WEDDING_CONFIG === 'undefined') {
    console.error('Lỗi: Chưa nạp file js/config.js!');
    return;
  }

  // 2. Render toàn bộ dữ liệu động từ Config
  initDynamicDOM(WEDDING_CONFIG);

  // 3. Khởi tạo hiệu ứng cuộn chuột Cinematic (Intersection Observer)
  initCinematicAnimations();

  // 4. Khởi tạo đồng hồ đếm ngược (Countdown)
  initCountdownTimer(WEDDING_CONFIG.event.isoDateTime);

  // 5. Khởi tạo Trình phát nhạc nền
  initMusicPlayer(WEDDING_CONFIG.music.url);

  // 6. Khởi tạo Xử lý Form RSVP (Webhook Integration)
  initRsvpHandler(WEDDING_CONFIG.webhook.rsvpUrl);

  // 7. Khởi tạo Tải file Lịch sự kiện (.ics)
  initCalendarDownload(WEDDING_CONFIG);

  // 8. Chờ ảnh quan trọng (nửa trên trang) load xong → khởi tạo Auto-Scroll
  preloadCriticalImages().then(() => {
    initAutoScroll();
  });
});

/* ==============================================================================
 * 0. SMART IMAGE PRELOADER (CHỈ CHỜ ẢNH PHẦN TRÊN - PHẦN DƯỚI TẢI NỀN)
 * ============================================================================== */
function preloadCriticalImages() {
  // Chỉ chờ các ảnh quan trọng nằm trong 2-3 màn hình đầu tiên
  const criticalIds = ['imgHero', 'imgDuoLeft', 'imgDuoRight', 'imgGroomAvatar', 'imgBrideAvatar'];
  const promises = criticalIds.map(id => {
    const img = document.getElementById(id);
    if (!img) return Promise.resolve();
    if (img.complete && img.naturalWidth > 0) {
      return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
    }
    if (img.src) {
      return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    }
    return Promise.resolve();
  });

  // Tối đa 3 giây — đủ nhanh mà vẫn đảm bảo ảnh đầu trang sẵn sàng
  const timeout = new Promise(resolve => setTimeout(resolve, 3000));
  return Promise.race([Promise.all(promises), timeout]);
}

/* ==============================================================================
 * 1. DOM MANIPULATION & DATA BINDING
 * ============================================================================== */
function initDynamicDOM(config) {
  // SEO & Meta
  document.title = config.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', config.meta.description);

  let faviconEl = document.querySelector('link[rel="icon"]') || document.querySelector('link[rel="shortcut icon"]');
  if (!faviconEl) {
    faviconEl = document.createElement('link');
    faviconEl.rel = 'icon';
    document.head.appendChild(faviconEl);
  }
  if (config.meta && config.meta.favicon) {
    faviconEl.href = config.meta.favicon;
    if (config.meta.favicon.endsWith('.png')) {
      faviconEl.type = 'image/png';
    }
  }

  // 1.1 Hero Section
  setImgSrc('imgHero', config.images.hero, config.fallbacks.hero);

  const heroDayStr = String(config.event.day).padStart(2, '0');
  const heroMonthStr = String(config.event.month.replace(/\D/g, '') || '10').padStart(2, '0');
  const heroYearStr = String(config.event.year).slice(-2);

  setText('txtHeroDay', heroDayStr);
  setText('txtHeroMonth', heroMonthStr);
  setText('txtHeroYear', heroYearStr);

  // 1.2 Save the Date & Couple Header
  setText('txtHeaderScript', config.invitation.headerScript);
  setText('txtDayOfWeek', config.event.dayOfWeek);
  setText('txtMonth', config.event.month);
  setText('txtDay', config.event.day);
  setText('txtYear', config.event.year);
  setText('txtTime', config.event.time);

  setText('txtGroomName', config.couple.groom.name);
  setText('txtGroomRole', config.couple.groom.role);
  setText('txtBrideName', config.couple.bride.name);
  setText('txtBrideRole', config.couple.bride.role);

  // 1.3 Duo Photos
  setImgSrc('imgDuoLeft', config.images.duoLeft, config.fallbacks.duoLeft);
  setImgSrc('imgDuoRight', config.images.duoRight, config.fallbacks.duoRight);

  // 1.4 Lời ngỏ & Thông điệp
  setText('txtOrnamentText', config.invitation.ornamentText);
  setText('txtInvitationTitle', config.invitation.title);
  setText('txtInvitationQuote', config.invitation.quote);
  setText('txtInvitationSubMessage', config.invitation.subMessage);

  // 1.5 Gia đình hai bên
  setImgSrc('imgGroomAvatar', config.images.groomAvatar, config.fallbacks.groomAvatar || config.images.duoLeft);
  setImgSrc('imgBrideAvatar', config.images.brideAvatar, config.fallbacks.brideAvatar || config.images.duoRight);

  setText('txtGroomPersonName', config.couple.groom.name.toUpperCase());
  setText('txtBridePersonName', config.couple.bride.name.toUpperCase());

  setText('txtGroomDad', config.couple.groom.dad);
  setText('txtGroomMom', config.couple.groom.mom);
  setText('txtGroomOrigin', config.couple.groom.origin);

  setText('txtBrideDad', config.couple.bride.dad);
  setText('txtBrideMom', config.couple.bride.mom);
  setText('txtBrideOrigin', config.couple.bride.origin);

  // 1.6 Lịch trình (Timeline)
  renderTimeline(config.timeline);

  // 1.7 Địa điểm tổ chức
  setText('txtVenueName', config.event.venueName);
  const venueAddressEl = document.getElementById('txtVenueAddress');
  if (venueAddressEl) {
    venueAddressEl.innerHTML = `${config.event.venueHall ? config.event.venueHall + '<br>' : ''}${config.event.venueAddress}`;
  }
  const btnMap = document.getElementById('btnMapLink');
  if (btnMap) btnMap.href = config.event.mapUrl;

  // 1.7.5 Gợi ý trang phục (Dresscode)
  renderDresscode(config.dresscode);

  // 1.7.6 Họa tiết nhánh hoa điểm xẹt ở góc (Botanical Accents)
  if (config.botanicalAccents) {
    setImgSrc('imgBotanicalSaveTheDate', config.botanicalAccents.saveTheDate);
    setImgSrc('imgBotanicalFamily', config.botanicalAccents.family);
    setImgSrc('imgBotanicalVenue1', config.botanicalAccents.venueTopRight);
    setImgSrc('imgBotanicalVenue2', config.botanicalAccents.venueBottomLeft);
  }

  // 1.8 Album hình cưới (Gallery)
  renderGallery(config.images.gallery, config.fallbacks.gallery);
  initLightbox(config.images.gallery);

  // 1.9 Mừng cưới & Tài khoản ngân hàng
  setText('txtGiftGroomTitle', `MỪNG CƯỚI CHÚ RỂ - ${config.couple.groom.name.toUpperCase()}`);
  setText('txtGiftBrideTitle', `MỪNG CƯỚI CÔ DÂU - ${config.couple.bride.name.toUpperCase()}`);

  setImgSrc('imgQrGroom', config.images.qrGroom, config.fallbacks.qrGroom);
  setImgSrc('imgQrBride', config.images.qrBride, config.fallbacks.qrBride);

  const bankGroomEl = document.getElementById('txtBankGroom');
  if (bankGroomEl) {
    bankGroomEl.innerHTML = `<strong>Ngân hàng:</strong> ${config.couple.groom.bank.bankName}<br>
                             <strong>STK:</strong> <span id="stkGroom">${config.couple.groom.bank.accountNumber}</span><br>
                             <strong>Chủ TK:</strong> ${config.couple.groom.bank.accountHolder}`;
  }

  const bankBrideEl = document.getElementById('txtBankBride');
  if (bankBrideEl) {
    bankBrideEl.innerHTML = `<strong>Ngân hàng:</strong> ${config.couple.bride.bank.bankName}<br>
                             <strong>STK:</strong> <span id="stkBride">${config.couple.bride.bank.accountNumber}</span><br>
                             <strong>Chủ TK:</strong> ${config.couple.bride.bank.accountHolder}`;
  }

  // 1.10 Footer
  setText('txtFooterThanks', config.footer.thanksScript);
  setText('txtFooterQuote', config.footer.quote);
  setText('txtFooterTagline', `${config.couple.groom.name.toUpperCase()} & ${config.couple.bride.name.toUpperCase()} • ${config.event.day}.${config.event.month.replace(/\D/g, '') || '01'}.${config.event.year}`);
}

/* Helper: Gán text an toàn */
function setText(elementId, text) {
  const el = document.getElementById(elementId);
  if (el && text !== undefined) {
    el.textContent = text;
  }
}

/* Helper: Gán ảnh kèm tự động thử đuôi file (.png/.jpg/.jpeg/.webp), chống cache trình duyệt & fallback */
function setImgSrc(imgId, src, fallbackSrc) {
  const img = document.getElementById(imgId);
  if (!img || !src) return;

  const versionedSrc = src.includes('?') ? src : `${src}?v=2.1`;
  img.src = versionedSrc;
  const triedExts = [];

  img.onerror = () => {
    const cleanSrc = src.split('?')[0];
    const match = cleanSrc.match(/^(.*)\.(jpg|jpeg|png|webp)$/i);
    if (match) {
      const basePath = match[1];
      const origExt = match[2].toLowerCase();
      const exts = ['png', 'jpg', 'jpeg', 'webp'].filter(e => e !== origExt && !triedExts.includes(e));
      if (exts.length > 0) {
        const nextExt = exts[0];
        triedExts.push(nextExt);
        img.src = `${basePath}.${nextExt}?v=2.1`;
        return;
      }
    }
    if (fallbackSrc && img.src !== fallbackSrc) {
      img.src = fallbackSrc;
    }
  };
}

/* Helper: Render Timeline */
function renderTimeline(timelineItems) {
  const container = document.getElementById('timelineContainer');
  if (!container || !Array.isArray(timelineItems)) return;

  container.innerHTML = '';
  timelineItems.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = `timeline-item cinematic delay-${(index % 4) + 1}`;
    itemEl.setAttribute('data-animate', '');
    itemEl.innerHTML = `
      <div class="timeline-content">
        <div class="timeline-time">${escapeHtml(item.time)}</div>
        <div class="timeline-label">${escapeHtml(item.title)}</div>
      </div>
      <div class="timeline-dot"><i class="${escapeHtml(item.icon)}"></i></div>
    `;
    container.appendChild(itemEl);
  });
}

/* Helper: Render Gallery */
function renderGallery(galleryImgs, fallbacks) {
  const container = document.getElementById('galleryContainer');
  if (!container || !Array.isArray(galleryImgs)) return;

  container.innerHTML = '';
  galleryImgs.forEach((src, idx) => {
    const isTall = idx === 0 || idx === 3;
    const fallback = Array.isArray(fallbacks) ? fallbacks[idx] : null;
    const itemEl = document.createElement('div');
    itemEl.className = `gallery-item ${isTall ? 'tall' : ''} cinematic delay-${(idx % 4) + 1}`;
    itemEl.setAttribute('data-animate', '');

    const img = document.createElement('img');
    img.className = 'img-cover';
    img.loading = 'lazy';
    img.src = src;
    img.alt = `Ảnh kỷ niệm ${idx + 1}`;

    const triedGalleryExts = [];
    img.onerror = () => {
      const match = src.match(/^(.*)\.(jpg|jpeg|png|webp)$/i);
      if (match) {
        const basePath = match[1];
        const origExt = match[2].toLowerCase();
        const exts = ['png', 'jpg', 'jpeg', 'webp'].filter(e => e !== origExt && !triedGalleryExts.includes(e));
        if (exts.length > 0) {
          const nextExt = exts[0];
          triedGalleryExts.push(nextExt);
          img.src = `${basePath}.${nextExt}`;
          return;
        }
      }
      if (fallback && img.src !== fallback) img.src = fallback;
    };

    itemEl.appendChild(img);
    container.appendChild(itemEl);
  });
}

/* Helper: Render Dresscode Swatches */
function renderDresscode(dresscode) {
  if (!dresscode) return;
  setText('txtDresscodeOrnament', dresscode.ornamentText || 'Trang Phục');
  setText('txtDresscodeTitle', dresscode.title || 'GỢI Ý DRESSCODE');
  setText('txtDresscodeDesc', dresscode.description || '');

  const swatchesContainer = document.getElementById('dresscodeSwatches');
  if (!swatchesContainer || !Array.isArray(dresscode.colors)) return;

  swatchesContainer.innerHTML = '';
  dresscode.colors.forEach(c => {
    const item = document.createElement('div');
    item.className = 'dresscode-item';
    item.innerHTML = `
      <div class="dresscode-swatch" style="background-color: ${escapeHtml(c.hex)};" title="${escapeHtml(c.name)}"></div>
      <span class="dresscode-name">${escapeHtml(c.name)}</span>
    `;
    swatchesContainer.appendChild(item);
  });
}

/* Helper: Lightbox Photo Zoom Engine */
let currentLightboxIndex = 0;
let lightboxImages = [];

function initLightbox(images) {
  lightboxImages = Array.isArray(images) ? [...images] : [];
  const modal = document.getElementById('lightboxModal');
  const overlay = document.getElementById('lightboxOverlay');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!modal) return;

  function openLightbox(index) {
    if (!lightboxImages || lightboxImages.length === 0) return;
    currentLightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
    updateLightbox();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }

  function updateLightbox() {
    const imgEl = document.getElementById('lightboxImg');
    const counterEl = document.getElementById('lightboxCounter');
    const activeSrc = lightboxImages[currentLightboxIndex];
    if (imgEl && activeSrc) {
      imgEl.src = activeSrc;
    }
    if (counterEl) {
      counterEl.textContent = `${currentLightboxIndex + 1} / ${lightboxImages.length}`;
    }
  }

  function showNext() {
    openLightbox(currentLightboxIndex + 1);
  }

  function showPrev() {
    openLightbox(currentLightboxIndex - 1);
  }

  if (closeBtn) closeBtn.onclick = (e) => { e.stopPropagation(); closeLightbox(); };
  if (overlay) overlay.onclick = closeLightbox;
  if (prevBtn) prevBtn.onclick = (e) => { e.stopPropagation(); showPrev(); };
  if (nextBtn) nextBtn.onclick = (e) => { e.stopPropagation(); showNext(); };

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  // Mở lightbox khi click vào các ảnh trong Album Gallery
  const galleryItems = document.querySelectorAll('#galleryContainer .gallery-item');
  galleryItems.forEach((item, index) => {
    item.style.cursor = 'pointer';
    item.onclick = () => {
      // Refresh danh sách ảnh từ DOM thực tế nếu có fallback
      const domImgs = Array.from(document.querySelectorAll('#galleryContainer .gallery-item img')).map(img => img.src);
      if (domImgs.length > 0) lightboxImages = domImgs;
      openLightbox(index);
    };
  });

  // Mở lightbox khi click vào Ảnh đôi (Duo Photos)
  const duoLeft = document.getElementById('imgDuoLeft');
  const duoRight = document.getElementById('imgDuoRight');

  if (duoLeft) {
    duoLeft.style.cursor = 'pointer';
    duoLeft.onclick = () => {
      lightboxImages = [duoLeft.src, duoRight ? duoRight.src : ''].filter(Boolean);
      openLightbox(0);
    };
  }
  if (duoRight) {
    duoRight.style.cursor = 'pointer';
    duoRight.onclick = () => {
      lightboxImages = [duoLeft ? duoLeft.src : '', duoRight.src].filter(Boolean);
      openLightbox(1);
    };
  }
}

/* ==============================================================================
 * 2. CINEMATIC SCROLL ANIMATIONS (INTERSECTION OBSERVER)
 * ============================================================================== */
function initCinematicAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    root: null,
    rootMargin: '60px 0px 60px 0px', // Đệm margin an toàn chống lặp hiệu ứng translateY(32px)
    threshold: 0.05
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Chỉ ẩn khi phần tử thực sự trôi hẳn ra ngoài mép màn hình (xa hơn 80px)
        const rect = entry.target.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > window.innerHeight + 80) {
          entry.target.classList.remove('is-visible');
        }
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => scrollObserver.observe(el));
}

/* ==============================================================================
 * 3. COUNTDOWN TIMER LOGIC
 * ============================================================================== */
function initCountdownTimer(isoTargetDate) {
  const weddingTimestamp = new Date(isoTargetDate).getTime();
  const elDays = document.getElementById('cdDays');
  const elHours = document.getElementById('cdHours');
  const elMins = document.getElementById('cdMins');
  const elSecs = document.getElementById('cdSecs');

  function update() {
    const now = new Date().getTime();
    const distance = weddingTimestamp - now;

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (elDays) elDays.textContent = String(days).padStart(2, '0');
      if (elHours) elHours.textContent = String(hours).padStart(2, '0');
      if (elMins) elMins.textContent = String(minutes).padStart(2, '0');
      if (elSecs) elSecs.textContent = String(seconds).padStart(2, '0');
    } else {
      if (elDays) elDays.textContent = '00';
      if (elHours) elHours.textContent = '00';
      if (elMins) elMins.textContent = '00';
      if (elSecs) elSecs.textContent = '00';
    }
  }

  setInterval(update, 1000);
  update();
}

/* ==============================================================================
 * 4. BACKGROUND MUSIC PLAYER
 * ============================================================================== */
function initMusicPlayer(audioUrl) {
  const musicBtn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgAudio');
  if (!musicBtn || !audio) return;

  if (audioUrl) {
    audio.src = audioUrl;
  }

  let isPlaying = false;

  musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
      audio.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add('playing');
        showToast('Đang phát nhạc nền ♫');
      }).catch(err => console.log('Autoplay prevented:', err));
    } else {
      audio.pause();
      isPlaying = false;
      musicBtn.classList.remove('playing');
      showToast('Đã dừng phát nhạc');
    }
  });

  // Tự động phát khi người dùng chạm vào màn hình lần đầu
  document.body.addEventListener('click', function initAutoplay() {
    if (!isPlaying) {
      audio.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add('playing');
      }).catch(() => { });
    }
  }, { once: true });
}

/* ==============================================================================
 * 5. RSVP FORM HANDLER WITH WEBHOOK SUPPORT
 * ============================================================================== */
function initRsvpHandler(webhookUrl) {
  const form = document.getElementById('rsvpForm');
  const wishesFeed = document.getElementById('wishesFeed');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const name = document.getElementById('guestName').value.trim();
    const side = document.querySelector('input[name="guestSide"]:checked').value;
    const count = document.getElementById('guestCount').value;
    const wish = document.getElementById('guestWish').value.trim();

    if (!name) return;

    // Payload dữ liệu
    const rsvpPayload = {
      timestamp: new Date().toISOString(),
      name: name,
      side: side,
      guestsCount: count,
      wish: wish || 'Chúc hai bạn trăm năm hạnh phúc!'
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...';
    }

    // Gửi dữ liệu tới Webhook URL / Firebase Realtime Database
    if (webhookUrl && !webhookUrl.includes('placeholder')) {
      try {
        const fetchOptions = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(rsvpPayload)
        };
        // Chỉ dùng no-cors đối với Google Apps Script (script.google.com), Firebase cần gửi CORS chuẩn
        if (webhookUrl.includes('script.google.com')) {
          fetchOptions.mode = 'no-cors';
        }
        let res = await fetch(webhookUrl, fetchOptions);
        if (!res.ok && webhookUrl.startsWith('/')) {
          await fetch('http://localhost:5089' + webhookUrl, fetchOptions);
        }
      } catch (err) {
        try {
          if (webhookUrl.startsWith('/')) {
            await fetch('http://localhost:5089' + webhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(rsvpPayload)
            });
          }
        } catch (e2) { }
      }
    }

    // Hiển thị lời chúc lên giao diện Sổ lưu bút
    if (wishesFeed) {
      const newWish = document.createElement('div');
      newWish.className = 'wish-item cinematic is-visible';
      newWish.innerHTML = `
        <div class="wish-author">
          <span>${escapeHtml(name)}</span>
          <span class="wish-role-tag">Khách ${escapeHtml(side)}</span>
        </div>
        <div class="wish-message">${escapeHtml(rsvpPayload.wish)}</div>
      `;
      wishesFeed.prepend(newWish);
    }

    form.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Gửi Xác Nhận & Lời Chúc';
    }

    showToast('Cảm ơn bạn đã gửi lời chúc và xác nhận tham dự!');
  });
}

/* ==============================================================================
 * 6. CALENDAR DOWNLOAD (.ICS)
 * ============================================================================== */
function initCalendarDownload(config) {
  const btn = document.getElementById('addToCalBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const title = `Lễ Thành Hôn ${config.couple.groom.name} & ${config.couple.bride.name}`;
    const cleanAddress = config.event.venueAddress.replace(/<br>/g, ', ');
    const icsContent =
      `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Wedding SaaS Template//VI
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:Trân trọng kính mời quý khách tham dự lễ thành hôn tại ${config.event.venueName}.
LOCATION:${config.event.venueName}, ${cleanAddress}
DTSTART:20270120T020000Z
DTEND:20270120T060000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thiep-cuoi-${slugify(config.couple.groom.name)}-${slugify(config.couple.bride.name)}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Đã tải lịch sự kiện về điện thoại/máy tính!');
  });
}

/* ==============================================================================
 * 7. TIỆN ÍCH HỖ TRỢ (HELPERS)
 * ============================================================================== */
function copyStk(elementId, message) {
  const text = document.getElementById(elementId)?.textContent.trim();
  if (!text) return;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(message));
  } else {
    const temp = document.createElement('input');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(message);
  }
}

function showToast(message) {
  const toast = document.getElementById('toastBox');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function slugify(text) {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

/* ==============================================================================
 * 8. ULTRA-SMOOTH AUTO-SCROLL ENGINE (60 FPS FLUID SCROLLING WITHOUT JANK)
 * ============================================================================== */
function initAutoScroll() {
  const IDLE_DELAY = 1000;       // Đợi 2.5 giây không thao tác thì bắt đầu cuộn
  const TOTAL_DURATION = 120000;  // 40 giây cuộn cực kỳ êm ái từ đầu đến cuối trang

  let animationFrameId = null;
  let idleTimer = null;
  let isAutoScrolling = false;
  let lastTimestamp = null;
  let accumulatedY = 0;
  let cachedMaxScroll = 0;

  // Đảm bảo khi nạp trang luôn về vị trí đầu (Top: 0)
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  // Tính toán chiều cao tối đa ngoài vòng lặp (ngăn Reflow Thrashing gây giật lag 60fps)
  function updateCachedMaxScroll() {
    cachedMaxScroll = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    ) - window.innerHeight;
  }

  function startAutoScroll() {
    updateCachedMaxScroll();
    if (cachedMaxScroll <= 10) return;

    accumulatedY = window.scrollY || window.pageYOffset;
    if (accumulatedY >= cachedMaxScroll - 10) {
      window.scrollTo(0, 0);
      accumulatedY = 0;
    }

    isAutoScrolling = true;
    lastTimestamp = null;

    // Tắt tạm thời scroll-behavior: smooth của CSS để tránh xung đột khung hình
    document.documentElement.style.scrollBehavior = 'auto';

    function step(timestamp) {
      if (!isAutoScrolling) return;
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
        animationFrameId = requestAnimationFrame(step);
        return;
      }

      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      // Tính toán vị trí Y mịn tuyệt đối bằng số thực subpixel
      const speed = cachedMaxScroll / TOTAL_DURATION; // px / ms
      accumulatedY += speed * delta;

      window.scrollTo(0, accumulatedY);

      if (accumulatedY < cachedMaxScroll - 2) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        stopAutoScroll();
        idleTimer = setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          idleTimer = setTimeout(startAutoScroll, IDLE_DELAY);
        }, 10000); // Chờ 10 giây ở cuối trang trước khi quay lại đầu
      }
    }

    animationFrameId = requestAnimationFrame(step);
  }

  function stopAutoScroll() {
    isAutoScrolling = false;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function handleUserInteraction() {
    stopAutoScroll();
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(startAutoScroll, IDLE_DELAY);
  }

  // Chỉ ngắt tự cuộn khi người dùng thực sự thao tác (vuốt/cuộn/bấm phím)
  const userEvents = ['wheel', 'touchstart', 'touchmove', 'keydown'];
  userEvents.forEach(evt => {
    window.addEventListener(evt, handleUserInteraction, { passive: true });
  });

  // Cập nhật lại maxScroll khi xoay màn hình hoặc đổi kích thước
  window.addEventListener('resize', updateCachedMaxScroll, { passive: true });

  // Khởi động sau khi toàn bộ ảnh nạp xong
  window.addEventListener('load', () => {
    updateCachedMaxScroll();
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(startAutoScroll, IDLE_DELAY);
  });

  updateCachedMaxScroll();
  idleTimer = setTimeout(startAutoScroll, IDLE_DELAY);
}

/* ==============================================================================
 * 9. INTERACTIVE GIFT BOX TOGGLE ENGINE
 * ============================================================================== */
function toggleGiftBox(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;

  const isOpen = box.classList.toggle('open');
  const toggleBtn = box.querySelector('.btn-toggle-gift');
  const subtitle = box.querySelector('.gift-subtitle');

  if (toggleBtn) {
    const icon = toggleBtn.querySelector('i');
    const text = toggleBtn.querySelector('.toggle-text');
    if (isOpen) {
      if (icon) icon.className = 'fa-solid fa-box-open';
      if (text) text.textContent = 'Đóng Hộp Quà';
      if (subtitle) subtitle.textContent = 'Đã mở hộp quà mừng';
    } else {
      if (icon) icon.className = 'fa-solid fa-gift';
      if (text) text.textContent = 'Mở Hộp Quà';
      if (subtitle) subtitle.textContent = 'Bấm để mở hộp quà mừng';
    }
  }
}

