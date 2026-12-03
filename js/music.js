document.addEventListener('DOMContentLoaded', () => {
    const btnOpen = document.getElementById('btn-open-invitation');
    const coverScreen = document.getElementById('cover-screen');
    const body = document.body;

    const music = document.getElementById('backgroundMusic');
    const btnMusicToggle = document.getElementById('btn-music-toggle');
    const iconMusicOn = document.getElementById('icon-music-on');
    const iconMusicOff = document.getElementById('icon-music-off');

    function updateMusicUI(isPlaying) {
        if (isPlaying) {
            iconMusicOn.classList.remove('hidden');
            iconMusicOff.classList.add('hidden');
            btnMusicToggle.classList.remove('bg-slate-600');
            btnMusicToggle.classList.add('bg-[#e63956]');
        } else {
            iconMusicOn.classList.add('hidden');
            iconMusicOff.classList.remove('hidden');
            btnMusicToggle.classList.remove('bg-[#e63956]');
            btnMusicToggle.classList.add('bg-slate-600');
        }
    }

    // Saat tombol "Buka Undangan" diklik
    btnOpen.addEventListener('click', () => {
        coverScreen.classList.add('hide-cover');
        body.style.overflowY = 'auto';

        music.play()
            .then(() => updateMusicUI(true))
            .catch((error) => {
                console.log('Audio diblokir oleh browser:', error);
                updateMusicUI(false);
            });
    });

    // Saat tombol musik di pojok kanan bawah diklik
    btnMusicToggle.addEventListener('click', () => {
        if (music.paused) {
            music.play()
                .then(() => updateMusicUI(true))
                .catch((error) => console.log('Gagal memutar audio:', error));
        } else {
            music.pause();
            updateMusicUI(false);
        }
    });
});