// ============================================
// KONFIGURASI UNDANGAN PERNIKAHAN - TEMA PINK
// ============================================

const CONFIG = {
    couple: {
        groom: {
            nickname: "Jelang",
            fullName: "Jelang Pratama, S.Kom",
            parent: "Putra ke-2 dari\nBapak H. Ahmad Pratama & Ibu Hj. Siti Aminah",
            // ↓ GANTI URL INI DENGAN FOTO ANDA (lihat cara di bawah)
            photo: "https://i.ibb.co.com/qMqYpGbn/foto-glang.jpg",
            social: "@jelangpratama"
        },
        bride: {
            nickname: "Shila",
            fullName: "Shila Azzahra, S.Pd",
            parent: "Putri ke-1 dari\nBapak H. Muhammad Rizki & Ibu Hj. Nurhalimah",
            // ↓ GANTI URL INI DENGAN FOTO ANDA
            photo: "https://i.ibb.co.com/DDjxNzjz/foto-shila.jpg",
            social: "@shilaazzahra"
        },
        greeting: "Assalamu'alaikum Wr. Wb.",
        invitationText: "Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di pernikahan kami.",
        closingText: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.\n\nWassalamu'alaikum Wr. Wb."
    },

    events: [
        {
            type: "Akad Nikah",
            icon: "💍",
            date: "2025-08-15",
            time: "08:00",
            endTime: "10:00",
            venue: "Masjid Agung Al-Azhar",
            address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan 12110",
            mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.7983!3d-6.2444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnMzkuOCJTIDEwNsKwNDcnNTMuOSJF!5e0!3m2!1sid!2sid!4v1",
            mapUrl: "https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta",
            wazeUrl: "https://waze.com/ul?ll=-6.2444,106.7983&navigate=yes"
        },
        {
            type: "Resepsi",
            icon: "🎉",
            date: "2025-08-15",
            time: "11:00",
            endTime: "14:00",
            venue: "Balai Kartini",
            address: "Jl. Gatot Subroto Kav. 37, Jakarta Selatan 12950",
            mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6!2d106.8251!3d-6.2261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzQuMCJTIDEwNsKwNDknMzAuNCJF!5e0!3m2!1sid!2sid!4v1",
            mapUrl: "https://maps.google.com/?q=Balai+Kartini+Jakarta",
            wazeUrl: "https://waze.com/ul?ll=-6.2261,106.8251&navigate=yes"
        }
    ],

    gifts: [
        {
            bank: "Bank Central Asia",
            bankShort: "BCA",
            accountNumber: "8320 4567 890",
            accountNumberRaw: "83204567890",
            recipient: "Shila Azzahra",
            color1: "#e91e8c",
            color2: "#ad1457"
        },
        {
            bank: "Bank Mandiri",
            bankShort: "MANDIRI",
            accountNumber: "1280 0345 6789",
            accountNumberRaw: "128003456789",
            recipient: "Jelang Pratama",
            color1: "#f06292",
            color2: "#c2185b"
        },
        {
            bank: "Bank Syariah Indonesia",
            bankShort: "BSI",
            accountNumber: "7190 2345 678",
            accountNumberRaw: "71902345678",
            recipient: "Shila Azzahra",
            color1: "#ec407a",
            color2: "#d81b60"
        }
    ],

    gallery: [
        // ↓ GANTI SEMUA URL INI DENGAN FOTO PREWEDDING ANDA
        { src: "img/1.jpg", caption: "Our First Meeting" },
        { src: "img/2.jpg", caption: "The Proposal" },
        { src: "img/3.jpeg", caption: "Together Forever" },
        { src: "img/4.jpg", caption: "Joy & Laughter" },
        { src: "img/5.jpeg", caption: "Walking Together" },
        { src: "img/6.jpeg", caption: "Eternal Love" }
    ],

    videoUrl: "",

    loveStory: [
        { year: "2020", title: "Pertama Bertemu", desc: "Kami bertemu pertama kali di acara seminar kampus. Senyumnya yang hangat membuat hari itu terasa istimewa." },
        { year: "2021", title: "Mulai Dekat", desc: "Obrolan ringan berubah menjadi percakapan yang tak pernah habis. Kami menemukan kenyamanan satu sama lain." },
        { year: "2023", title: "Lamaran", desc: "Di bawah langit senja yang indah, dengan cincin di tangan, aku meminta dia untuk melangkah bersama selamanya." },
        { year: "2025", title: "Pernikahan", desc: "Dengan izin Allah SWT, kami siap menyatukan langkah dalam ikatan suci pernikahan." }
    ],

    music: {
        src: "https://c.top4top.io/m_3745qh1qr1.mp3",
        autoplay: false,
        loop: true
    },

    spreadsheet: {
        url: "https://script.google.com/macros/s/AKfycbwj-s5krBo_pcS9ZfYDpAHjDAm3MzhjyRlBlN3Tj0faWcyuI_dXIKwjr67S4wkEgeky9Q/exec"
    },

    healthProtocol: {
        enabled: true,
        items: [
            "Gunakan masker selama acara berlangsung",
            "Jaga jarak aman antar tamu undangan",
            "Cuci tangan atau gunakan hand sanitizer yang disediakan",
            "Hindari berjabat tangan secara langsung",
            "Bagi yang merasa tidak sehat, mohon tetap di rumah"
        ]
    },

    dashboard: {
      password : "admin123",
        bgPhoto: "https://i.ibb.co/4ZQmNfR/groom-placeholder.png"
    }
};