// ============================================
// RSVP & WISHES - GOOGLE SPREADSHEET BACKEND
// ============================================
// File ini menangani semua komunikasi dengan
// Google Apps Script Web App sebagai backend
// ============================================

const SPREADSHEET_API = {
    baseUrl: () => CONFIG.spreadsheet.url,

    // Submit RSVP
    async submitRSVP(data) {
        const url = this.baseUrl();
        if (!url || url === 'https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec') {
            console.warn('Spreadsheet URL belum dikonfigurasi. RSVP disimpan lokal saja.');
            this.saveLocal('rsvp', data);
            return { success: true, message: 'RSVP tersimpan (lokal)' };
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify({ action: 'rsvp', ...data })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('RSVP submit error:', error);
            // Fallback: simpan lokal
            this.saveLocal('rsvp', data);
            return { success: true, message: 'RSVP tersimpan (lokal - offline)' };
        }
    },

    // Submit Wish
    async submitWish(data) {
        const url = this.baseUrl();
        if (!url || url === 'https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec') {
            console.warn('Spreadsheet URL belum dikonfigurasi. Ucapan disimpan lokal saja.');
            this.saveLocal('wishes', data);
            return { success: true, message: 'Ucapan tersimpan (lokal)' };
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify({ action: 'wishes', ...data })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Wish submit error:', error);
            this.saveLocal('wishes', data);
            return { success: true, message: 'Ucapan tersimpan (lokal - offline)' };
        }
    },

    // Fetch all wishes
    async fetchWishes() {
        const url = this.baseUrl();
        if (!url || url === 'https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec') {
            // Load dari localStorage
            const local = this.getLocal('wishes');
            return { success: true, data: local };
        }

        try {
            const response = await fetch(`${url}?action=getWishes`);
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Fetch wishes error:', error);
            const local = this.getLocal('wishes');
            return { success: true, data: local };
        }
    },

    // Fetch all RSVP data
    async fetchRSVP() {
        const url = this.baseUrl();
        if (!url || url === 'https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec') {
            const local = this.getLocal('rsvp');
            return { success: true, data: local };
        }

        try {
            const response = await fetch(`${url}?action=getRsvp`);
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Fetch RSVP error:', error);
            const local = this.getLocal('rsvp');
            return { success: true, data: local };
        }
    },

    // Fetch stats
    async fetchStats() {
        const url = this.baseUrl();
        if (!url || url === 'https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec') {
            const rsvp = this.getLocal('rsvp');
            const wishes = this.getLocal('wishes');
            return {
                success: true,
                data: {
                    total: rsvp.length,
                    hadir: rsvp.filter(r => r.kehadiran === 'Hadir').length,
                    tidak: rsvp.filter(r => r.kehadiran === 'Tidak Hadir').length,
                    pendamping: rsvp.reduce((sum, r) => sum + (parseInt(r.pendamping) || 0), 0),
                    ucapan: wishes.length
                }
            };
        }

        try {
            const response = await fetch(`${url}?action=getStats`);
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Fetch stats error:', error);
            const rsvp = this.getLocal('rsvp');
            const wishes = this.getLocal('wishes');
            return {
                success: true,
                data: {
                    total: rsvp.length,
                    hadir: rsvp.filter(r => r.kehadiran === 'Hadir').length,
                    tidak: rsvp.filter(r => r.kehadiran === 'Tidak Hadir').length,
                    pendamping: rsvp.reduce((sum, r) => sum + (parseInt(r.pendamping) || 0), 0),
                    ucapan: wishes.length
                }
            };
        }
    },

    // ============================================
    // LOCAL STORAGE FALLBACK
    // ============================================
    saveLocal(key, data) {
        const stored = JSON.parse(localStorage.getItem(`wedding_${key}`) || '[]');
        stored.push({ ...data, timestamp: new Date().toISOString() });
        localStorage.setItem(`wedding_${key}`, JSON.stringify(stored));
    },

    getLocal(key) {
        return JSON.parse(localStorage.getItem(`wedding_${key}`) || '[]');
    }
};

// Convenience functions used by script.js
function submitRSVP(data) {
    return SPREADSHEET_API.submitRSVP(data);
}

function submitWish(data) {
    return SPREADSHEET_API.submitWish(data);
}

function fetchWishes() {
    return SPREADSHEET_API.fetchWishes();
}