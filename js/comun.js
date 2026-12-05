// Utilidades compartidas en todas las páginas - Para Natali
(function () {
    // 1. Fondo Aurora ambiental
    if (!document.querySelector('.aurora-bg')) {
        const aurora = document.createElement('div');
        aurora.className = 'aurora-bg';
        aurora.innerHTML = '<div class="aurora-orb aurora-orb-1"></div><div class="aurora-orb aurora-orb-2"></div>';
        document.body.prepend(aurora);
    }

    // 2. Corazones flotantes (optimizado para no saturar móviles)
    const container = document.getElementById('hearts-container');
    const heartSymbols = ['💖', '💕', '💗', '💓', '🌸', '✨'];
    const isMobile = window.innerWidth < 640;

    window.romanticSymbols = heartSymbols;

    window.createFloatingHeart = function (customSymbols) {
        if (!container) return;
        const pool = customSymbols || window.romanticSymbols;
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerText = pool[Math.floor(Math.random() * pool.length)];
        heart.style.left = (Math.random() * 94 + 3) + 'vw';
        heart.style.animationDuration = (Math.random() * 4 + 6.5) + 's';
        heart.style.fontSize = (Math.random() * 12 + (isMobile ? 13 : 16)) + 'px';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 11000);
    };

    if (container) {
        const intervalMs = isMobile ? 950 : 650;
        const initialCount = isMobile ? 5 : 8;
        setInterval(() => window.createFloatingHeart(), intervalMs);
        for (let i = 0; i < initialCount; i++) {
            setTimeout(() => window.createFloatingHeart(), i * 180);
        }
    }

    // 3. Efecto sutil de corazones al tocar/hacer clic en zonas libres
    const tapEmojis = ['💖', '✨', '💕', '🌸'];
    document.addEventListener('click', (e) => {
        if (e.target.closest('button, a, audio, video, input, .no-tap-heart')) return;
        const count = isMobile ? 3 : 4;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('span');
            p.className = 'tap-heart';
            p.innerText = tapEmojis[Math.floor(Math.random() * tapEmojis.length)];
            p.style.left = e.clientX + 'px';
            p.style.top = e.clientY + 'px';
            p.style.setProperty('--tx', (Math.random() * 64 - 32).toFixed(0) + 'px');
            p.style.setProperty('--ty', (Math.random() * -55 - 18).toFixed(0) + 'px');
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 900);
        }
    });

    // 4. Animaciones suaves al hacer scroll
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        reveals.forEach((el) => observer.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 5. Botón flotante "Volver arriba" (cómodo en celular cuando hay muchas canciones/videos)
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-top-btn';
    scrollBtn.type = 'button';
    scrollBtn.setAttribute('aria-label', 'Volver arriba');
    scrollBtn.className = 'fixed bottom-5 right-4 sm:right-6 z-40 w-11 h-11 rounded-full bg-gray-900/90 backdrop-blur-md border border-brand-pink/50 text-brand-rose shadow-[0_0_18px_rgba(236,72,153,0.35)] flex items-center justify-center opacity-0 pointer-events-none translate-y-4 transition-all duration-300 hover:scale-110 hover:bg-brand-pink hover:text-white';
    scrollBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 15l7-7 7 7"/></svg>';
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 360) {
            scrollBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        } else {
            scrollBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        }
    }, { passive: true });
})();
