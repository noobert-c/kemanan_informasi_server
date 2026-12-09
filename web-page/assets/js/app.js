/* Interaksi ringan untuk LaundryFlow */
document.addEventListener('DOMContentLoaded', function () {
  // Accordion pesanan
  document.querySelectorAll('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = open;
    });
  });

  // Kirim OTP ke database dan aktifkan hitung mundur
  var otpBtn = document.getElementById('kirim-otp');
  var waInput = document.getElementById('wa');
  var otpInput = document.getElementById('otp');

  if (otpBtn) {
    otpBtn.addEventListener('click', async function () {
      var waVal = waInput ? waInput.value.trim() : '';
      if (!waVal) {
        alert('Silakan isi nomor WhatsApp terlebih dahulu.');
        if (waInput) waInput.focus();
        return;
      }

      otpBtn.disabled = true;
      var originalText = otpBtn.textContent;
      otpBtn.textContent = 'Mengirim…';

      try {
        var res = await fetch('kirim-otp.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ wa: waVal })
        });
        var data = await res.json();

        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Gagal mengirim OTP.');
        }

        // Tampilkan notifikasi dan otomatis isi atau beri tahu kode OTP
        if (data.data && data.data.code) {
          alert('Kode OTP Anda: ' + data.data.code + '\n(Kode ini juga telah tersimpan di database)');
          if (otpInput && !otpInput.value) {
            otpInput.placeholder = 'Kode: ' + data.data.code;
          }
        }

        // Hitung mundur 30 detik untuk kirim ulang
        var s = 30;
        otpBtn.textContent = 'Kirim ulang ' + s + 'd';
        var t = setInterval(function () {
          s--;
          if (s <= 0) {
            clearInterval(t);
            otpBtn.disabled = false;
            otpBtn.textContent = 'Kirim OTP';
          } else {
            otpBtn.textContent = 'Kirim ulang ' + s + 'd';
          }
        }, 1000);

      } catch (err) {
        alert(err.message || 'Gagal mengirim kode OTP.');
        otpBtn.disabled = false;
        otpBtn.textContent = originalText;
      }
    });
  }
});
