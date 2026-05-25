// ==========================================================================
// CONFIGURASI UTAMA
// ==========================================================================
// Ganti teks di dalam tanda petik dengan URL Web App (Google Apps Script) Anda sendiri!
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxDQJJ9FNzVoTuT9lo6tBo7XxmHJLi0EViW5sl2C1BoBTll-0Xh7FOlN5TWetSQr7Hw/exec";

// ==========================================================================
// CORE SYSTEM & ANIMASI GLOBAL
// ==========================================================================
// JALANKAN AOS (Animate On Scroll)
AOS.init();

// VARIABLE GLOBAL MUSIK
var music = document.querySelector('.music');
var isPlaying = false; 

// FUNGSI TOMBOL MUSIK (PLAY/PAUSE)
function toggleMusic(event) {
    if (event) event.preventDefault();
    var musicButton = document.getElementById('music-button');
    if (!musicButton || !music) return;

    if (isPlaying) {
        musicButton.innerHTML = '<i class="fas fa-fw fa-compact-disc"></i>';
        musicButton.classList.remove('rotate');
        musicButton.style.transform = 'translateY(0)';
        music.pause();
    } else {
        musicButton.innerHTML = '<i class="fas fa-fw fa-pause"></i>';
        musicButton.classList.add('rotate');
        music.play().catch(function (err) {
            console.warn('Play musik gagal:', err);
        });
    }
    isPlaying = !isPlaying;
}

// ==========================================================================
// COUNTDOWN WEDDING TIMER
// ==========================================================================
var countdownDate = new Date("June 09, 2026 10:00:00").getTime();
var x = setInterval(function () {
    var now = new Date().getTime();
    var distance = countdownDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    var countdownElement = document.getElementById('countdown-wedding');
    if (countdownElement) {
        countdownElement.innerHTML = `
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${days}</h5>
                <div>Hari</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${hours}</h5>
                <div>Jam</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${minutes}</h5>
                <div>Menit</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${seconds}</h5>
                <div>Detik</div>
            </div>
        </div>`;

        if (distance < 0) {
            clearInterval(x);
            countdownElement.innerHTML = "<span class='text-center p-3 rounded text-light m-2'><h2>Sudah dimulai!</h2></span>";
        }
    }
}, 1000);

// ==========================================================================
// SISTEM PARSING NAMA TAMU (URL PARAMETER)
// ==========================================================================
const urlParams = new URLSearchParams(window.location.search); 
const panggilan = urlParams.get('p') || '';
const nama = urlParams.get('n') || '';
const namaSambutan = document.querySelector('#nama-sambutan');

if(namaSambutan) {
    namaSambutan.innerText = `${panggilan} ${nama}`.trim();
}

// ==========================================================================
// FITUR PEMBUKAAN: BUKA UNDANGAN & AUTOPLAY MUSIK
// ==========================================================================
document.addEventListener('DOMContentLoaded', function () {
    var btnGetStarted = document.querySelector('.btn-get-started');
    var nav = document.querySelector('.nav');

    if (btnGetStarted && nav) {
        btnGetStarted.addEventListener('click', function () {
            // Membuka kunci scroll halaman
            document.body.classList.remove('no-scroll');
            nav.classList.add('show');
            
            // Pemicu Musik Autoplay agar lolos blokir otomatis browser modern
            if (music) {
                music.play().then(function () {
                    isPlaying = true;
                    var musicButton = document.getElementById('music-button');
                    if (musicButton) {
                        musicButton.innerHTML = '<i class="fas fa-fw fa-pause"></i>';
                        musicButton.classList.add('rotate');
                    }
                }).catch(function (err) {
                    console.warn('Gagal memutar musik otomatis:', err);
                });
            }

            var pembukaSection = document.querySelector('#pembuka-section');
            if (pembukaSection) {
                pembukaSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// ==========================================================================
// FITUR KREDIAL: SALIN REKENING (COPY TO CLIPBOARD)
// ==========================================================================
function copyText(el) {
    var content = jQuery(el).siblings('div.card-container').find('div.card-number').text().trim();
    var temp = document.createElement("textarea");
    document.body.appendChild(temp);
    temp.value = content.replace(/\s+/g, '');
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);

    jQuery(el).text('Berhasil di Copy');
    setTimeout(function () {
        jQuery(el).html(`<i class="fas fa-regular fa-copy"></i> Copy`);
    }, 2000); 
}

// ==========================================================================
// FITUR RSVP (RESERVASI KEHADIRAN)
// ==========================================================================
window.addEventListener("load", function(){
    const form = document.getElementById('rsvp-form');
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const status = document.getElementById('status').value;
        const namaInput = document.getElementById('nama').value.trim();

        if (namaInput === "") {
            Swal.fire({ icon: "error", text: "Nama harus diisi" });
            return;
        }

        if (status === "" || status === "0") {
            Swal.fire({ icon: "error", text: "Pilih salah satu status terlebih dahulu" });
            return;
        }

        const data = new FormData(form);
        const action = e.target.action;
        const inputs = form.querySelectorAll('input, select, button');
        
        inputs.forEach(input => { input.disabled = true; });

        fetch(action, {
            method: 'POST',
            body: data
        })
        .then(() => {
            Swal.fire({
                icon: "success",
                text: "Konfirmasi kehadiran anda berhasil terkirim!"
            });
            form.reset();
        })
        .catch((error) => {
            Swal.fire({
                icon: "error",
                text: "Terjadi kesalahan sistem, silakan coba lagi."
            });
            console.error(error);
        })
        .finally(() => {
            inputs.forEach(input => { input.disabled = false; });
        });
    });
});

// ==========================================================================
// OPTIMASI FITUR UCAPAN & DOA (STYLE INSTAGRAM WEDDING + ANTI-DELAY)
// ==========================================================================
let cachedComments = []; // Variabel penampung cache memori data komentar

// 1. FUNGSI MEMUAT KOMENTAR
function loadComments() {
    const container = document.getElementById('comment-container');
    if (!container) return;

    // Trik Akselerasi Kilat: Tampilkan cache jika sudah tersedia
    if (cachedComments.length > 0) {
        renderComments(cachedComments, container);
    }

    // Ambil data terbaru di latar belakang (Background Sync)
    fetch(SCRIPT_URL + "?action=read")
    .then(res => {
        if (!res.ok) throw new Error('Respon jaringan bermasalah');
        return res.json();
    })
    .then(data => {
        if (!data || !Array.isArray(data)) return;
        
        // Hanya render ulang jika data spreadsheet berubah/ada update baru
        if (JSON.stringify(data) !== JSON.stringify(cachedComments)) {
            cachedComments = data; 
            renderComments(data, container);
        }
    })
    .catch(err => {
        console.error("Gagal memuat ucapan:", err);
        if (cachedComments.length === 0) {
            container.innerHTML = '<p class="text-muted text-center py-4" style="font-size: 13px;">Gagal memuat ucapan. Periksa koneksi internet Anda.</p>';
        }
    });
}

// FUNGSI STRUKTUR RENDER DOM KOMENTAR
function renderComments(data, container) {
    container.innerHTML = ''; 

    if (data.length === 0) {
        container.innerHTML = '<p class="text-muted text-center py-4" style="font-size: 14px;">Belum ada ucapan. Jadilah yang pertama!</p>';
        return;
    }

    // Urutan komentar terbaru diposisikan paling atas
    const dataTerbaru = [...data].reverse();

    dataTerbaru.forEach(item => {
        if (!item.nama || !item.pesan) return;

        const box = document.createElement('div');
        box.className = 'p-3 mb-3 bg-white rounded-4 border animate__animated animate__fadeIn';
        box.style.borderColor = '#fce4ec'; 
        box.style.boxShadow = '0 4px 15px rgba(244, 143, 177, 0.08)';
        
        const usernameIG = item.nama.toLowerCase().replace(/\s+/g, '_');
        const inisialHuruf = item.nama.charAt(0).toUpperCase();

        box.innerHTML = `
            <div class="d-flex align-items-start">
                <div class="d-flex align-items-center justify-content-center rounded-circle me-3 text-white fw-bold shadow-sm" 
                     style="width: 40px; height: 40px; background: linear-gradient(135deg, #f48fb1, #ffb74d); font-size: 14px; flex-shrink: 0; border: 2px solid #fff;">
                    ${inisialHuruf}
                </div>
                <div class="w-100">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <strong class="text-dark" style="font-size: 13.5px; letter-spacing: -0.1px;">
                            ${usernameIG} <i class="fas fa-check-circle text-pink ms-1" style="font-size: 11px; color: #f48fb1 !important;"></i>
                        </strong>
                    </div>
                    <p class="mb-0 text-secondary" style="font-size: 13px; line-height: 1.5; white-space: pre-line; color: #4f4f4f !important;">
                        ${item.pesan}
                    </p>
                </div>
            </div>
        `;
        container.appendChild(box);
    });
}

// 2. FUNGSI MENGIRIM KOMENTAR BARU
const commentForm = document.getElementById('comment-form');
if (commentForm) {
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        e.stopPropagation(); 
        
        const namaInput = document.getElementById('comment-nama');
        const pesanInput = document.getElementById('comment-pesan');
        const btn = this.querySelector('button[type="submit"]');
        
        if (!namaInput.value.trim() || !pesanInput.value.trim()) {
            Swal.fire({ icon: 'warning', text: 'Nama dan ucapan tidak boleh kosong!' });
            return;
        }

        const namaTerbaca = namaInput.value.trim();
        const pesanTerbaca = pesanInput.value.trim();

        btn.disabled = true;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin me-2"></i>Mengirim...`;

        const params = new URLSearchParams();
        params.append('action', 'write');
        params.append('nama', namaTerbaca);
        params.append('pesan', pesanTerbaca);

        fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', 
            body: params
        })
        .then(() => {
            // Masukkan data baru secara instan ke memori lokal browser
            cachedComments.push({ nama: namaTerbaca, pesan: pesanTerbaca });
            
            const container = document.getElementById('comment-container');
            if (container) renderComments(cachedComments, container);

            Swal.fire({
                icon: 'success',
                title: 'Terima Kasih',
                text: 'Ucapan & Doa Anda berhasil dikirim!',
                confirmButtonColor: '#f48fb1'
            });

            pesanInput.value = ''; 
        })
        .catch((error) => {
            console.error("Error kirim komentar:", error);
            Swal.fire({ icon: 'error', text: 'Terjadi kesalahan sistem, silakan coba lagi.' });
        })
        .finally(() => {
            btn.disabled = false;
            btn.innerHTML = `<i class="fas fa-paper-plane me-2"></i>Kirim Ucapan`;
        });
    });
}

// AUTOMATISASI MUAT KOMENTAR SAAT HALAMAN DIBUKA
document.addEventListener('DOMContentLoaded', loadComments);