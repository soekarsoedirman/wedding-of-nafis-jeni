document.addEventListener('DOMContentLoaded', () => {
    // Target waktu: 27 Desember 2026 pukul 09:00:00 WIB (+07:00)
    const targetDate = new Date('2026-12-27T09:00:00+07:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const containerEl = document.getElementById('countdown-container');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            clearInterval(timerInterval);
            containerEl.innerHTML = `
                <div class="col-span-4 glass-card rounded-2xl p-6 shadow-lg">
                    <p class="font-serif-custom text-xl md:text-2xl font-semibold text-rose-200">Acara Sedang / Telah Berlangsung</p>
                </div>
            `;
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);
});