/**
 * music.js — Pemutar musik latar & logika tombol buka undangan
 * Logika inti tidak berubah; warna tombol disesuaikan dengan tema earth tone.
 */
document.addEventListener('DOMContentLoaded', () => {
    const btnOpen      = document.getElementById('btn-open-invitation');
    const coverScreen  = document.getElementById('cover-screen');
    const body         = document.body;

    const music        = document.getElementById('backgroundMusic');
    const btnToggle    = document.getElementById('btn-music-toggle');
    const iconOn       = document.getElementById('icon-music-on');
    const iconOff      = document.getElementById('icon-music-off');

    /* ── Perbarui tampilan tombol musik ── */
    function updateMusicUI(isPlaying) {
        if (isPlaying) {
            iconOn.classList.remove('hidden');
            iconOff.classList.add('hidden');
            btnToggle.style.background = '#C8714A';   /* terracotta */
        } else {
            iconOn.classList.add('hidden');
            iconOff.classList.remove('hidden');
            btnToggle.style.background = '#8B7355';   /* brown muted */
        }
    }

    /* ── Tombol "Buka Undangan" ── */
    if (btnOpen && coverScreen) {
        btnOpen.addEventListener('click', () => {
            coverScreen.classList.add('hide-cover');
            body.style.overflowY = 'auto';

            music.play()
                .then(() => updateMusicUI(true))
                .catch((err) => {
                    console.info('Audio diblokir browser (autoplay policy):', err);
                    updateMusicUI(false);
                });
        });
    }

    /* ── Tombol toggle musik pojok kanan bawah ── */
    if (btnToggle) {
        btnToggle.addEventListener('click', () => {
            if (music.paused) {
                music.play()
                    .then(() => updateMusicUI(true))
                    .catch((err) => console.info('Gagal putar audio:', err));
            } else {
                music.pause();
                updateMusicUI(false);
            }
        });
    }
});
