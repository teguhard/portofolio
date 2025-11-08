


    // Kirim pesan
function kirimPesan() {
  alert("Terima kasih, pesan Anda telah terkirim!");
  return false; // mencegah reload halaman
}

// Ubah tema (dark / light)
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Ubah ikon & simpan preferensi
  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀️ Mode Terang";
    localStorage.setItem("tema", "gelap");
  } else {
    toggleBtn.textContent = "🌙 Mode Gelap";
    localStorage.setItem("tema", "terang");
  }
});

// Cek preferensi tersimpan
window.onload = () => {
  const tema = localStorage.getItem("tema");
  if (tema === "gelap") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️ Mode Terang";
  }
};
