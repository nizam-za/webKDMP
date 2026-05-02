// Smooth scroll untuk anchor & aktif nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
            if (this.closest('.nav-links')) this.classList.add('active');
        }
    });
});

// Active nav berdasarkan scroll
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll('section');
    let scrollPos = window.scrollY + 150;
    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            let id = sec.getAttribute('id');
            if (id) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) link.classList.add('active');
                });
            }
        }
    });
});

// Elemen form
const formBox = document.getElementById('pendaftaranBox');
const showHeroBtn = document.getElementById('showFormBtnHero');
const showCtaBtn = document.getElementById('showFormBtnCTA');
const closeBtn = document.getElementById('closeFormBtn');
const registrationForm = document.getElementById('registrationForm');
const alertDiv = document.getElementById('formAlert');

// Fungsi tampilkan form dengan smooth scroll ke form dan animasi
function showForm() {
    if (!formBox.classList.contains('show-form')) {
        formBox.classList.add('show-form');
        // scroll ke form dengan efek smooth
        formBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        formBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function hideForm() {
    if (formBox.classList.contains('show-form')) {
        formBox.classList.remove('show-form');
        // sembunyikan juga alert jika ada
        alertDiv.style.display = 'none';
    }
}

// Event listeners untuk tombol buka
if (showHeroBtn) showHeroBtn.addEventListener('click', showForm);
if (showCtaBtn) showCtaBtn.addEventListener('click', showForm);
if (closeBtn) closeBtn.addEventListener('click', hideForm);

// Handle submit form
registrationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value.trim();
    const telepon = document.getElementById('telepon').value.trim();
    const desa = document.getElementById('desa').value.trim();
    
    if (!nama || !telepon || !desa) {
        alertDiv.textContent = '❌ Nama, Nomor HP, dan Desa harus diisi!';
        alertDiv.className = 'alert-message alert-error';
        alertDiv.style.display = 'block';
        setTimeout(() => { alertDiv.style.display = 'none'; }, 4000);
        return;
    }
    if (telepon.length < 8) {
        alertDiv.textContent = '📱 Nomor telepon terlalu pendek, harap masukkan nomor valid.';
        alertDiv.className = 'alert-message alert-error';
        alertDiv.style.display = 'block';
        setTimeout(() => { alertDiv.style.display = 'none'; }, 4000);
        return;
    }
     const pekerjaan = document.getElementById('pekerjaan').value;
    const simpananSelect = document.getElementById('simpanan');
    const simpananValue = simpananSelect.options[simpananSelect.selectedIndex].text;
    const email = document.getElementById('email').value.trim() || '-';
    const catatan = document.getElementById('catatan').value.trim() || '-';
    
    // Simulasi sukses
    alertDiv.textContent = `✅ Pendaftaran berhasil! Terima kasih ${nama}, kami akan menghubungi ke ${telepon}. Simpanan pokok ${simpananValue}`;
    alertDiv.className = 'alert-message alert-success';
    alertDiv.style.display = 'block';
    
    // opsional reset form setelah sukses? lebih baik tidak reset agar user lihat data, tapi kita biarkan terbuka 
    // setelah sukses bisa sembunyikan form dalam 3 detik? boleh opsional agar rapi
    setTimeout(() => {
        // reset hanya pesan, tidak menghilangkan form otomatis agar user bisa daftar ulang jika perlu
        // Tapi kita bisa biarkan form tetap, user bisa close manual. Tapi untuk kenyamanan, setelah 4 detik form bisa auto hide?
        // tidak merusak UX, lebih baik tidak autohide.
    }, 100);
});