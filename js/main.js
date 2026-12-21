document.addEventListener('DOMContentLoaded', function () {
  // 1. MOBILE DRAWER INTERACTION
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const burgerIcon = document.getElementById('burger-icon');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        burgerIcon.classList.remove('fa-bars');
        burgerIcon.classList.add('fa-xmark');
      } else {
        mobileMenu.classList.add('hidden');
        burgerIcon.classList.remove('fa-xmark');
        burgerIcon.classList.add('fa-bars');
      }
    });

    // Close mobile drawer when link clicked
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        burgerIcon.classList.remove('fa-xmark');
        burgerIcon.classList.add('fa-bars');
      });
    });
  }

  // 2. SET MINIMUM DATE FOR RESERVATION INPUT TO TODAY
  const dateInput = document.getElementById('tanggal_kunjungan');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // 3. FORM RESERVASI & WHATSAPP REDIRECTION ENGINE
  const bookingForm = document.getElementById('booking-form');
  const inputNama = document.getElementById('nama_instansi');
  const inputTanggal = document.getElementById('tanggal_kunjungan');
  const inputTamu = document.getElementById('jumlah_tamu');

  const errNama = document.getElementById('err-nama');
  const errTanggal = document.getElementById('err-tanggal');
  const errTamu = document.getElementById('err-tamu');
  const formAlert = document.getElementById('form-alert');

  // WhatsApp Engine Endpoint Config
  const TARGET_PHONE = "6285640852101"; // Nomor WA Ibu Riyanti

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();

      // Reset state & error message displays
      let isValid = true;
      errNama.classList.add('hidden');
      errTanggal.classList.add('hidden');
      errTamu.classList.add('hidden');
      formAlert.classList.add('hidden');
      formAlert.className = 'hidden mb-6 p-4 rounded-xl text-sm font-medium transition-all';

      // Read & Trim inputs
      const namaValue = inputNama.value.trim();
      const tanggalValue = inputTanggal.value;
      const tamuValue = parseInt(inputTamu.value, 10);

      // Validation Rule 1: Nama Instansi NOT_EMPTY
      if (!namaValue) {
        errNama.classList.remove('hidden');
        isValid = false;
      }

      // Validation Rule 2: Tanggal NOT_EMPTY & MUST_BE_FUTURE_DATE
      if (!tanggalValue) {
        errTanggal.innerText = 'Rencana tanggal kunjungan wajib diisi.';
        errTanggal.classList.remove('hidden');
        isValid = false;
      } else {
        const selectedDate = new Date(tanggalValue + 'T00:00:00');
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);

        if (selectedDate < todayDate) {
          errTanggal.innerText = 'Tanggal kunjungan tidak boleh di masa lalu.';
          errTanggal.classList.remove('hidden');
          isValid = false;
        }
      }

      // Validation Rule 3: Jumlah Tamu NOT_EMPTY & VALUE > 0
      if (!tamuValue || isNaN(tamuValue) || tamuValue <= 0) {
        errTamu.classList.remove('hidden');
        isValid = false;
      }

      if (!isValid) {
        formAlert.innerText = 'Mohon lengkapi formulir dengan data yang valid sebelum melanjutkan.';
        formAlert.classList.remove('hidden');
        formAlert.classList.add('bg-red-100', 'text-red-800', 'border', 'border-red-200');
        return;
      }

      // Date Parsing Logic Data (Locale "id-ID")
      const dateObj = new Date(tanggalValue + 'T00:00:00');
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const tanggalKunjunganTerformat = dateObj.toLocaleDateString('id-ID', dateOptions);

      // Concatenate string template
      const rawMessage = `Halo Ibu Riyanti / Pengurus KWT Mekar Lestari, perkenalkan kami dari *${namaValue}*.

` +
        `Kami berencana mengajukan permohonan kunjungan eduwisata pada:
` +
        `- Hari/Tanggal: *${tanggalKunjunganTerformat}*
` +
        `- Estimasi Rombongan: *${tamuValue} Orang*

` +
        `Mohon informasi ketersediaan tempat serta konfirmasi lebih lanjut. Terima kasih banyak.`;

      // URL Encode & Build Endpoint Target
      const encodedMessage = encodeURIComponent(rawMessage);
      const whatsappURL = `https://wa.me/${TARGET_PHONE}?text=${encodedMessage}`;

      // Feedback Banner Success
      formAlert.innerText = 'Menghubungkan ke WhatsApp Ibu Riyanti...';
      formAlert.classList.remove('hidden');
      formAlert.classList.add('bg-emerald-100', 'text-emerald-900', 'border', 'border-emerald-300');

      // Redirect to WhatsApp endpoint in new tab
      setTimeout(function () {
        window.open(whatsappURL, '_blank');
      }, 600);
    });
  }
});
