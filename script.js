
document.addEventListener('DOMContentLoaded', () => {
    // CTA Button Interaction
    const ctaBtn = document.getElementById('ctaBtn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            alert('Thank you for exploring! Welcome aboard.');
        });
    }

    // Interactive Theme Accent Toggle Feature
    const themeToggle = document.getElementById('themeToggle');
    // Theme persistence across pages using localStorage
    const THEME_KEY = 'aa_theme_altered';
    let isAltered = false;

    function applyThemeState(altered) {
        isAltered = !!altered;
        if (isAltered) {
            document.documentElement.style.setProperty('--bg-lace', '#F0E6D8');
            if (themeToggle) themeToggle.textContent = '✨ Reset';
        } else {
            document.documentElement.style.setProperty('--bg-lace', '#F9F6F0');
            if (themeToggle) themeToggle.textContent = '✨ Sparkle';
        }
    }

    // Initialize theme from storage
    try {
        const stored = localStorage.getItem(THEME_KEY);
        applyThemeState(stored === '1');
    } catch (e) {
        applyThemeState(false);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            isAltered = !isAltered;
            try {
                localStorage.setItem(THEME_KEY, isAltered ? '1' : '0');
            } catch (e) {}
            applyThemeState(isAltered);
        });
    }

    // Sync theme across tabs/windows
    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY) {
            applyThemeState(e.newValue === '1');
        }
    });

    // Mobile and tablet menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('nav');
    if (menuToggle && nav) {
        const closeMenu = () => {
            nav.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        };

        const openMenu = () => {
            nav.classList.add('open');
            menuToggle.classList.add('open');
            menuToggle.setAttribute('aria-expanded', 'true');
            menuToggle.textContent = '✕';
        };

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';

        menuToggle.addEventListener('click', () => {
            const isOpen = !nav.classList.contains('open');
            if (isOpen) {
                openMenu();
            } else {
                closeMenu();
            }
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 1024) {
                    closeMenu();
                }
            });
        });

        document.addEventListener('click', (event) => {
            const clickedInsideNav = nav.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideNav && !clickedToggle && nav.classList.contains('open')) {
                closeMenu();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) {
                closeMenu();
            }
        });
    }
})