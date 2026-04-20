// ============================================
// DASHBOARD.JS - LOGIKA ADMIN DASHBOARD
// ============================================

let currentTab = 'rsvp';
let allRSVPData = [];
let allWishesData = [];

// ============================================
// LOGIN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = document.getElementById('loginPassword').value;

        if (password === CONFIG.dashboard.password) {
            document.getElementById('loginScreen').style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
            sessionStorage.setItem('dashAuth', 'true');
            loadAllData();
        } else {
            document.getElementById('loginError').textContent = 'Password salah!';
            document.getElementById('loginPassword').value = '';
            setTimeout(() => {
                document.getElementById('loginError').textContent = '';
            }, 3000);
        }
    });

    // Check session
    if (sessionStorage.getItem('dashAuth') === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        loadAllData();
    }
});

// ============================================
// LOGOUT
// ============================================
function logout() {
    sessionStorage.removeItem('dashAuth');
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('loginPassword').value = '';
}

// ============================================
// LOAD ALL DATA
// ============================================
async function loadAllData() {
    await loadStats();
    await loadRSVPData();
    await loadWishesData();
}

async function refreshData() {
    const icon = document.getElementById('refreshIcon');
    icon.parentElement.classList.add('spinning');

    await loadAllData();

    setTimeout(() => {
        icon.parentElement.classList.remove('spinning');
        showToast('Data berhasil diperbarui', 'success');
    }, 800);
}

// ============================================
// STATS
// ============================================
async function loadStats() {
    try {
        const result = await SPREADSHEET_API.fetchStats();
        if (result.success && result.data) {
            animateNumber('statTotal', result.data.total);
            animateNumber('statHadir', result.data.hadir);
            animateNumber('statTidak', result.data.tidak);
            animateNumber('statPendamping', result.data.pendamping);
            animateNumber('statUcapan', result.data.ucapan);
        }
    } catch (error) {
        console.error('Stats error:', error);
    }
}

function animateNumber(elementId, target) {
    const el = document.getElementById(elementId);
    const start = parseInt(el.textContent) || 0;
    const duration = 600;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.round(start + (target - start) * eased);
        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ============================================
// RSVP TABLE
// ============================================
async function loadRSVPData() {
    try {
        const result = await SPREADSHEET_API.fetchRSVP();
        if (result.success && result.data) {
            allRSVPData = result.data;
            renderRSVPTable(allRSVPData);
        } else {
            document.getElementById('rsvpTableBody').innerHTML =
                '<tr><td colspan="7" class="dash-empty">Tidak ada data RSVP</td></tr>';
        }
    } catch (error) {
        console.error('RSVP load error:', error);
        document.getElementById('rsvpTableBody').innerHTML =
            '<tr><td colspan="7" class="dash-empty">Gagal memuat data</td></tr>';
    }
}

function renderRSVPTable(data) {
    const tbody = document.getElementById('rsvpTableBody');

    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="dash-empty">Tidak ada data</td></tr>';
        return;
    }

    // Sort by timestamp descending
    const sorted = [...data].sort((a, b) => {
        const tA = a.timestamp ? new Date(a.timestamp).getTime() : 0;
        const tB = b.timestamp ? new Date(b.timestamp).getTime() : 0;
        return tB - tA;
    });

    tbody.innerHTML = sorted.map((row, i) => {
        const time = row.timestamp ? formatDashTime(row.timestamp) : '-';
        const kehadiran = row.kehadiran || '-';
        const badgeClass = kehadiran === 'Hadir' ? 'badge-hadir' : 'badge-tidak';
        const pendamping = row.pendamping || '0';
        const makanan = row.makanan || '-';
        const pesan = row.pesan || '-';

        return `
            <tr>
                <td>${i + 1}</td>
                <td style="white-space:nowrap;font-size:0.8rem;color:var(--text-muted)">${time}</td>
                <td style="font-weight:500;color:var(--text-primary)">${escapeHtml(row.nama || '-')}</td>
                <td><span class="badge ${badgeClass}">${escapeHtml(kehadiran)}</span></td>
                <td style="text-align:center">${pendamping}</td>
                <td>${escapeHtml(makanan)}</td>
                <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${escapeHtml(pesan)}">${escapeHtml(pesan)}</td>
            </tr>
        `;
    }).join('');
}

function filterRSVP() {
    const filter = document.getElementById('filterKehadiran').value;
    const search = document.getElementById('searchRSVP').value.toLowerCase().trim();

    let filtered = [...allRSVPData];

    if (filter !== 'all') {
        filtered = filtered.filter(r => r.kehadiran === filter);
    }

    if (search) {
        filtered = filtered.filter(r =>
            (r.nama || '').toLowerCase().includes(search) ||
            (r.pesan || '').toLowerCase().includes(search)
        );
    }

    renderRSVPTable(filtered);
}

// ============================================
// WISHES
// ============================================
async function loadWishesData() {
    try {
        const result = await SPREADSHEET_API.fetchWishes();
        if (result.success && result.data) {
            allWishesData = result.data;
            renderWishesGrid(allWishesData);
        } else {
            document.getElementById('wishesGrid').innerHTML =
                '<div class="dash-empty">Belum ada ucapan</div>';
        }
    } catch (error) {
        console.error('Wishes load error:', error);
        document.getElementById('wishesGrid').innerHTML =
            '<div class="dash-empty">Gagal memuat ucapan</div>';
    }
}

function renderWishesGrid(data) {
    const grid = document.getElementById('wishesGrid');

    if (!data || data.length === 0) {
        grid.innerHTML = '<div class="dash-empty">Belum ada ucapan</div>';
        return;
    }

    const sorted = [...data].sort((a, b) => {
        const tA = a.timestamp ? new Date(a.timestamp).getTime() : 0;
        const tB = b.timestamp ? new Date(b.timestamp).getTime() : 0;
        return tB - tA;
    });

    grid.innerHTML = sorted.map(w => {
        const initial = (w.nama || '?').charAt(0).toUpperCase();
        const time = w.timestamp ? formatDashTime(w.timestamp) : '';
        return `
            <div class="wish-dash-card">
                <div class="wish-dash-header">
                    <div class="wish-dash-avatar">${initial}</div>
                    <div>
                        <div class="wish-dash-name">${escapeHtml(w.nama)}</div>
                        <div class="wish-dash-time">${time}</div>
                    </div>
                </div>
                <div class="wish-dash-message">${escapeHtml(w.ucapan)}</div>
            </div>
        `;
    }).join('');
}

// ============================================
// TABS
// ============================================
function switchTab(tab) {
    currentTab = tab;

    document.querySelectorAll('.dash-tab').forEach((t, i) => {
        t.classList.toggle('active', (i === 0 && tab === 'rsvp') || (i === 1 && tab === 'wishes'));
    });

    document.getElementById('tabRsvp').style.display = tab === 'rsvp' ? 'block' : 'none';
    document.getElementById('tabWishes').style.display = tab === 'wishes' ? 'block' : 'none';
}

// ============================================
// EXPORT CSV
// ============================================
function exportCSV(type) {
    let csvContent = '';
    let filename = '';

    if (type === 'rsvp') {
        filename = 'rsvp-data.csv';
        csvContent = 'No,Waktu,Nama,Kehadiran,Pendamping,Makanan,Pesan\n';
        const sorted = [...allRSVPData].sort((a, b) => {
            return new Date(b.timestamp || 0) - new Date(a.timestamp || 0);
        });
        sorted.forEach((row, i) => {
            const time = row.timestamp ? new Date(row.timestamp).toLocaleString('id-ID') : '';
            const pesan = (row.pesan || '').replace(/"/g, '""');
            csvContent += `${i + 1},"${time}","${row.nama || ''}","${row.kehadiran || ''}","${row.pendamping || 0}","${row.makanan || ''}","${pesan}"\n`;
        });
    } else if (type === 'wishes') {
        filename = 'ucapan-data.csv';
        csvContent = 'No,Waktu,Nama,Ucapan\n';
        const sorted = [...allWishesData].sort((a, b) => {
            return new Date(b.timestamp || 0) - new Date(a.timestamp || 0);
        });
        sorted.forEach((row, i) => {
            const time = row.timestamp ? new Date(row.timestamp).toLocaleString('id-ID') : '';
            const ucapan = (row.ucapan || '').replace(/"/g, '""');
            csvContent += `${i + 1},"${time}","${row.nama || ''}","${ucapan}"\n`;
        });
    }

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);

    showToast(`File ${filename} berhasil didownload`, 'success');
}

// ============================================
// UTILITIES
// ============================================
function formatDashTime(timestamp) {
    try {
        const date = new Date(timestamp);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch {
        return '-';
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type] || 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}