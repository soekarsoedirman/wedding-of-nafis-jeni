// Membaca query parameter dari URL
const params = new URLSearchParams(window.location.search);

// Mengambil nilai parameter tamu
const namaTamu = params.get("tamu");

// Menampilkan nama tamu
const element = document.getElementById("namaTamu");

if (namaTamu) {
    element.textContent = namaTamu;
} else {
    element.textContent = "Tamu Undangan Spesial";
}

document.addEventListener("DOMContentLoaded", function() {
    const btnBukaUndangan = document.getElementById("btn-open-invitation");
    const music = document.getElementById("backgroundMusic");

    btnBukaUndangan.addEventListener("click", function() {
        // Memutar musik saat tombol diklik
        music.play().catch(function(error) {
            console.log("Audio diblokir oleh browser:", error);
        });

        // (Opsional) Kode untuk menghilangkan halaman cover undangan bisa diletakkan di sini
        // contoh: document.getElementById("cover-page").style.display = "none";
    });
});