// ============================================
// SCRIPT UTAMA - TEMA PINK LUCU (SAFE IMAGES)
// ============================================

let isMusicPlaying = false;
let countdownInterval = null;
let isInvitationOpened = false;
let particleAnimId = null;

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    populateContent();
    initParticleCanvas();
    initScrollAnimations();
    initRSVPForm();
    initWishesForm();
    loadWishes();
});

// ============================================
// PRELOADER
// ============================================
function initPreloader() {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 2200);
}

// ============================================
// FALLBACK FOTO - kalau URL mati, tampil gradient
// ============================================
function safeImg(imgEl, name, isPortrait) {
    if (!imgEl) return;
    
    imgEl.onerror = function() {
        this.onerror = null; // cegah loop
        
        const initial = (name || '?').charAt(0).toUpperCase();
        const w = this.width || 300;
        const h = this.height || 400;
        
        // Buat canvas fallback
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        
        // Gradient pink
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#f8bbd0');
        grad.addColorStop(0.5, '#f48fb1');
        grad.addColorStop(1, '#e91e8c');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        
        // Lingkaran dekorasi
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.arc(
                Math.random() * w,
                Math.random() * h,
                20 + Math.random() * 60,
                0, Math.PI * 2
            );
            ctx.fill();
        }
        
        // Hati kecil dekorasi
        ctx.globalAlpha = 0.15;
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 5; i++) {
            drawCanvasHeart(ctx, Math.random() * w, Math.random() * h, 8 + Math.random() * 15);
        }
        
        // Inisial nama (besar di tengah)
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.round(h * 0.3)}px 'Playfair Display', serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.2)';
        ctx.shadowBlur = 10;
        ctx.fillText(initial, w / 2, h / 2 - 10);
        
        // Nama lengkap di bawah
        ctx.shadowBlur = 0;
        ctx.font = `${Math.round(h * 0.05)}px 'Cormorant Garamond', serif`;
        ctx.globalAlpha = 0.9;
        ctx.fillText(name || '', w / 2, h / 2 + h * 0.18);
        
        // Ganti src dengan data URL dari canvas
        this.src = canvas.toDataURL('image/png');
        this.style.objectFit = 'cover';
    };
}

function drawCanvasHeart(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    const s = size / 10;
    ctx.beginPath();
    ctx.moveTo(0, -s * 3);
    ctx.bezierCurveTo(-s * 5, -s * 8, -s * 10, -s * 2, 0, s * 5);
    ctx.bezierCurveTo(s * 10, -s * 2, s * 5, -s * 8, 0, -s * 3);
    ctx.fill();
    ctx.restore();
}

// ============================================
// PARTIKEL HATI & BINTANG PINK (Canvas)
// ============================================
function initParticleCanvas() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 40;

    function resize() {
        canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
        canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
        ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < maxParticles; i++) particles.push(createParticle());

    function createParticle() {
        const types = ['heart', 'star', 'circle', 'sparkle'];
        const colors = [
            'rgba(233,30,140,VAR)', 'rgba(240,98,146,VAR)',
            'rgba(244,143,177,VAR)', 'rgba(248,187,208,VAR)',
            'rgba(255,105,180,VAR)', 'rgba(255,182,193,VAR)',
            'rgba(219,112,147,VAR)', 'rgba(255,192,203,VAR)',
        ];
        return {
            x: Math.random() * canvas.offsetWidth,
            y: Math.random() * canvas.offsetHeight,
            size: 3 + Math.random() * 10,
            speedY: -0.2 - Math.random() * 0.5,
            speedX: (Math.random() - 0.5) * 0.3,
            opacity: 0.2 + Math.random() * 0.4,
            type: types[Math.floor(Math.random() * types.length)],
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.02,
            color: colors[Math.floor(Math.random() * colors.length)],
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: 0.02 + Math.random() * 0.03
        };
    }

    function drawHeart(x, y, size, color, rotation) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
        ctx.fillStyle = color; ctx.beginPath();
        const s = size / 10;
        ctx.moveTo(0, -s * 3);
        ctx.bezierCurveTo(-s * 5, -s * 8, -s * 10, -s * 2, 0, s * 5);
        ctx.bezierCurveTo(s * 10, -s * 2, s * 5, -s * 8, 0, -s * 3);
        ctx.fill(); ctx.restore();
    }

    function drawStar(x, y, size, color, rotation) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
        ctx.fillStyle = color; ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * size * 0.6, Math.sin(a) * size * 0.6);
        }
        ctx.closePath(); ctx.fill(); ctx.restore();
    }

    function drawCircle(x, y, size, color) {
        ctx.fillStyle = color; ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2); ctx.fill();
    }

    function drawSparkle(x, y, size, color, rotation) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
        ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath();
        ctx.moveTo(-size, 0); ctx.lineTo(size, 0);
        ctx.moveTo(0, -size); ctx.lineTo(0, size);
        ctx.stroke(); ctx.restore();
    }

    function animate() {
        const w = canvas.offsetWidth, h = canvas.offsetHeight;
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.y += p.speedY; p.x += p.speedX;
            p.rotation += p.rotSpeed; p.pulse += p.pulseSpeed;
            const op = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse));
            const col = p.color.replace('VAR', op.toFixed(2));
            if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
            if (p.x < -20) p.x = w + 20;
            if (p.x > w + 20) p.x = -20;
            switch (p.type) {
                case 'heart': drawHeart(p.x, p.y, p.size, col, p.rotation); break;
                case 'star': drawStar(p.x, p.y, p.size, col, p.rotation); break;
                case 'circle': drawCircle(p.x, p.y, p.size, col); break;
                case 'sparkle': drawSparkle(p.x, p.y, p.size, col, p.rotation); break;
            }
        });
        particleAnimId = requestAnimationFrame(animate);
    }
    animate();
}

// ============================================
// POPULATE CONTENT
// ============================================
function populateContent() {
    const { couple, events, gifts, gallery, videoUrl, loveStory, healthProtocol } = CONFIG;

    // Cover portraits — dengan fallback
    const bridePhotoEl = document.getElementById('bridePhoto');
    const groomPhotoEl = document.getElementById('groomPhoto');
    bridePhotoEl.src = couple.bride.photo;
    groomPhotoEl.src = couple.groom.photo;
    safeImg(bridePhotoEl, couple.bride.nickname, true);
    safeImg(groomPhotoEl, couple.groom.nickname, true);

    document.getElementById('coverGreeting').textContent = couple.greeting;
    document.getElementById('brideName').textContent = couple.bride.nickname;
    document.getElementById('groomName').textContent = couple.groom.nickname;

    const eventDate = new Date(events[0].date);
    document.getElementById('coverDate').textContent = eventDate.toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    document.getElementById('invitationText').textContent = couple.invitationText;

    // Couple cards — dengan fallback
    const bridePhotoCardEl = document.getElementById('bridePhotoCard');
    const groomPhotoCardEl = document.getElementById('groomPhotoCard');
    bridePhotoCardEl.src = couple.bride.photo;
    groomPhotoCardEl.src = couple.groom.photo;
    safeImg(bridePhotoCardEl, couple.bride.fullName, true);
    safeImg(groomPhotoCardEl, couple.groom.fullName, true);

    document.getElementById('brideFullName').textContent = couple.bride.fullName;
    document.getElementById('groomFullName').textContent = couple.groom.fullName;
    document.getElementById('brideParent').textContent = couple.bride.parent;
    document.getElementById('groomParent').textContent = couple.groom.parent;

    // Timeline
    const timelineEl = document.getElementById('timeline');
    loveStory.forEach(item => {
        timelineEl.innerHTML += `
            <div class="timeline-item animate-on-scroll">
                <div class="timeline-dot"></div>
                <div>
                    <div class="timeline-year">${item.year}</div>
                    <div class="timeline-title">${item.title}</div>
                    <div class="timeline-desc">${item.desc}</div>
                </div>
            </div>`;
    });

    // Events
    const eventsGrid = document.getElementById('eventsGrid');
    events.forEach(ev => {
        const d = new Date(ev.date);
        const ds = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        eventsGrid.innerHTML += `
            <div class="event-card animate-on-scroll">
                <div class="event-icon">${ev.icon}</div>
                <div class="event-type">${ev.type}</div>
                <div class="event-detail"><i class="far fa-calendar"></i> ${ds}</div>
                <div class="event-detail"><i class="far fa-clock"></i> ${ev.time} - ${ev.endTime} WIB</div>
                <div class="event-venue">${ev.venue}</div>
                <div class="event-address">${ev.address}</div>
            </div>`;
    });

    // Map
    const mapTabs = document.getElementById('mapTabs');
    const mapEmbed = document.getElementById('mapEmbed');
    const mapButtons = document.getElementById('mapButtons');
    events.forEach((ev, i) => {
        mapTabs.innerHTML += `<button class="map-tab ${i === 0 ? 'active' : ''}" onclick="switchMap(${i})">${ev.type}</button>`;
    });
    function renderMap(i) {
        const ev = events[i];
        mapEmbed.innerHTML = `<iframe src="${ev.mapEmbed}" allowfullscreen loading="lazy"></iframe>`;
        mapButtons.innerHTML = `
            <a href="${ev.mapUrl}" target="_blank" rel="noopener" class="map-btn"><i class="fab fa-google"></i> Google Maps</a>
            <a href="${ev.wazeUrl}" target="_blank" rel="noopener" class="map-btn"><i class="fab fa-waze"></i> Waze</a>`;
    }
    renderMap(0);
    window.switchMap = (i) => {
        document.querySelectorAll('.map-tab').forEach((t, j) => t.classList.toggle('active', j === i));
        renderMap(i);
    };

    // Gallery — dengan fallback
    const galleryGrid = document.getElementById('galleryGrid');
    gallery.forEach((item, idx) => {
        galleryGrid.innerHTML += `
            <div class="gallery-item animate-on-scroll" onclick="openLightbox('${item.src}', '${item.caption}')">
                <img src="${item.src}" alt="${item.caption}" loading="lazy" id="galleryImg${idx}">
                <span class="gallery-caption">${item.caption}</span>
            </div>`;
    });
    // Pasang fallback setelah elemen ada di DOM
    gallery.forEach((item, idx) => {
        const gImg = document.getElementById(`galleryImg${idx}`);
        if (gImg) safeImg(gImg, item.caption, false);
    });

    // Video
    if (videoUrl) {
        document.getElementById('videoSection').style.display = 'block';
        document.getElementById('videoFrame').src = videoUrl;
    }

    // Gift cards
    const giftCardsEl = document.getElementById('giftCards');
    gifts.forEach(g => {
        giftCardsEl.innerHTML += `
            <div class="gift-card animate-on-scroll" style="--card-c1: ${g.color1}; --card-c2: ${g.color2};">
                <button class="gift-copy-btn" onclick="copyAccount('${g.accountNumberRaw}', this)" title="Salin nomor rekening">
                    <i class="far fa-copy"></i>
                </button>
                <div class="gift-card-header">
                    <span class="gift-bank-name">${g.bank}</span>
                    <span class="gift-bank-short">${g.bankShort}</span>
                </div>
                <div>
                    <div class="gift-chip"></div>
                    <div class="gift-account-number">${g.accountNumber}</div>
                </div>
                <div>
                    <div class="gift-recipient-label">a.n.</div>
                    <div class="gift-recipient-name">${g.recipient}</div>
                </div>
            </div>`;
    });

    // Health
    if (healthProtocol.enabled) {
        document.getElementById('healthSection').style.display = 'block';
        const healthGrid = document.getElementById('healthGrid');
        const icons = ['fa-head-side-mask', 'fa-people-arrows', 'fa-hands-wash', 'fa-handshake-slash', 'fa-house-medical'];
        healthProtocol.items.forEach((item, i) => {
            healthGrid.innerHTML += `
                <div class="health-item animate-on-scroll">
                    <i class="fas ${icons[i] || 'fa-shield-virus'}"></i>
                    <span>${item}</span>
                </div>`;
        });
    }

    // Closing
    document.getElementById('closingText').textContent = couple.closingText;
    document.getElementById('closingBride').textContent = couple.bride.fullName;
    document.getElementById('closingGroom').textContent = couple.groom.fullName;

    // Music
    const audio = document.getElementById('bgMusic');
    audio.src = CONFIG.music.src;
    audio.loop = CONFIG.music.loop;
}

// ============================================
// OPEN INVITATION - DENGAN AUTOPLAY MUSIK
// ============================================
function openInvitation() {
    if (isInvitationOpened) return;
    isInvitationOpened = true;
    const btn = document.getElementById('btnOpen');
    btn.style.opacity = '0'; 
    btn.style.pointerEvents = 'none'; 
    btn.style.transform = 'scale(0.9)';
    document.getElementById('scrollHint').style.display = 'flex';
    
    setTimeout(() => {
        const mc = document.getElementById('mainContent');
        mc.style.display = 'block';
        requestAnimationFrame(() => mc.classList.add('visible'));
        
        startCountdown();
        
        // Auto play musik saat tombol diklik
        // (browser mengizinkan autoplay karena ada interaksi klik)
        const audio = document.getElementById('bgMusic');
        audio.play().then(() => {
            document.getElementById('musicToggle').classList.add('playing');
            isMusicPlaying = true;
        }).catch(() => {
            // Jika masih diblok (jarang terjadi setelah klik),
            // tampilkan tombol musik agar tamu bisa klik manual
            console.log('Autoplay blocked, silakan klik tombol musik');
        });
        
        document.getElementById('musicToggle').style.display = 'flex';
        
        setTimeout(() => { 
            document.getElementById('mainContent').scrollIntoView({ behavior: 'smooth' }); 
        }, 300);
    }, 400);
}

// ============================================
// COUNTDOWN
// ============================================
function startCountdown() {
    const weddingDate = new Date(CONFIG.events[0].date + 'T' + CONFIG.events[0].time + ':00').getTime();
    function update() {
        const dist = weddingDate - new Date().getTime();
        if (dist < 0) {
            clearInterval(countdownInterval);
            ['cdDays','cdHours','cdMinutes','cdSeconds'].forEach(id => document.getElementById(id).textContent = '00');
            return;
        }
        document.getElementById('cdDays').textContent = String(Math.floor(dist / 86400000)).padStart(2, '0');
        document.getElementById('cdHours').textContent = String(Math.floor((dist % 86400000) / 3600000)).padStart(2, '0');
        document.getElementById('cdMinutes').textContent = String(Math.floor((dist % 3600000) / 60000)).padStart(2, '0');
        document.getElementById('cdSeconds').textContent = String(Math.floor((dist % 60000) / 1000)).padStart(2, '0');
    }
    update();
    countdownInterval = setInterval(update, 1000);
}


// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
}

// ============================================
// LIGHTBOX
// ============================================
function openLightbox(src, caption) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxCaption').textContent = caption;
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ============================================
// COPY ACCOUNT
// ============================================
function copyAccount(number, btn) {
    const doCopy = () => {
        btn.classList.add('copied'); btn.innerHTML = '<i class="fas fa-check"></i>';
        showToast('Nomor rekening berhasil disalin!', 'success');
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = '<i class="far fa-copy"></i>'; }, 2000);
    };
    navigator.clipboard.writeText(number).then(doCopy).catch(() => {
        const ta = document.createElement('textarea'); ta.value = number;
        ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        doCopy();
    });
}

// ============================================
// TOAST
// ============================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ============================================
// RSVP FORM
// ============================================
function initRSVPForm() {
    const form = document.getElementById('rsvpForm');
    const pg = document.getElementById('pendampingGroup');
    const mg = document.getElementById('makananGroup');
    form.querySelectorAll('input[name="kehadiran"]').forEach(r => r.addEventListener('change', (e) => {
        const h = e.target.value === 'Hadir';
        pg.style.display = h ? 'block' : 'none';
        mg.style.display = h ? 'block' : 'none';
    }));
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('rsvpSubmitBtn');
        btn.classList.add('loading'); btn.disabled = true;
        const data = {
            nama: form.querySelector('[name="nama"]').value.trim(),
            kehadiran: form.querySelector('[name="kehadiran"]:checked')?.value || '',
            pendamping: form.querySelector('[name="pendamping"]').value,
            makanan: form.querySelector('[name="makanan"]:checked')?.value || '',
            pesan: form.querySelector('[name="pesan"]').value.trim()
        };
        if (!data.nama || !data.kehadiran) { showToast('Mohon lengkapi nama dan konfirmasi kehadiran', 'error'); btn.classList.remove('loading'); btn.disabled = false; return; }
        try {
            const result = await submitRSVP(data);
            if (result.success) {
                showToast(data.kehadiran === 'Hadir' ? 'Terima kasih! Konfirmasi kehadiran Anda telah diterima.' : 'Terima kasih telah mengonfirmasi.', 'success');
                form.reset(); pg.style.display = 'none'; mg.style.display = 'none';
            } else { showToast(result.message || 'Terjadi kesalahan.', 'error'); }
        } catch (err) { showToast('Gagal mengirim. Periksa koneksi internet Anda.', 'error'); }
        btn.classList.remove('loading'); btn.disabled = false;
    });
}

// ============================================
// WISHES
// ============================================
function initWishesForm() {
    const form = document.getElementById('wishesForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nama = form.querySelector('[name="nama"]').value.trim();
        const ucapan = form.querySelector('[name="ucapan"]').value.trim();
        if (!nama || !ucapan) { showToast('Mohon isi nama dan ucapan', 'error'); return; }
        try {
            const result = await submitWish({ nama, ucapan });
            if (result.success) { showToast('Ucapan Anda berhasil dikirim!', 'success'); form.reset(); loadWishes(); }
            else { showToast(result.message || 'Gagal.', 'error'); }
        } catch (err) { showToast('Gagal mengirim. Periksa koneksi.', 'error'); }
    });
}

async function loadWishes() {
    try { const result = await fetchWishes(); if (result.success && result.data) renderWishes(result.data); }
    catch (err) { console.log('Wishes offline'); }
}

function renderWishes(wishes) {
    const c = document.getElementById('wishesList');
    if (!wishes || wishes.length === 0) {
        c.innerHTML = '<div class="wishes-empty"><i class="fas fa-comment-dots"></i><p>Belum ada ucapan. Jadilah yang pertama!</p></div>';
        return;
    }
    c.innerHTML = [...wishes].reverse().map(w => {
        const initial = (w.nama || '?').charAt(0).toUpperCase();
        const time = w.timestamp ? formatWishTime(w.timestamp) : '';
        return `<div class="wish-card"><div class="wish-header"><div class="wish-avatar">${initial}</div><div class="wish-meta"><div class="wish-name">${escapeHtml(w.nama)}</div><div class="wish-time">${time}</div></div></div><div class="wish-message">${escapeHtml(w.ucapan)}</div></div>`;
    }).join('');
}

function formatWishTime(ts) {
    try { return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch { return ''; }
}

function escapeHtml(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }