document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar & Back to Top Controller
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Mobile Menu Drawer Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // 3. Intersection Observer Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => revealObserver.observe(element));

    // 4. Interactive Project Category Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // 5. Interactive Experience Category Filter
    const expBtns = document.querySelectorAll('.exp-btn');
    const expCards = document.querySelectorAll('.exp-card');

    expBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            expBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-exp');

            expCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // 6. 3D Card Tilt Effect
    const tiltCards = document.querySelectorAll('.card-3d');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.transform = `perspective(1000px) rotateX(\({rotateX}deg) rotateY(\){rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.boxShadow = `\({-rotateY * 0.8}px\){rotateX * 0.8 + 6}px 0px 0px #1E293B`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.boxShadow = `6px 6px 0px 0px #1E293B`;
        });
    });

    // 7. Interactive Code Terminal Typing Animation
    const typedTarget = document.getElementById('terminal-typed');
    const defaultText = `{\n  "name": "Alya",\n  "university": "Universitas Negeri Semarang",\n  "major": "Information Systems '24",\n  "status": "Available for Internship & Freelance"\n}`;

    let i = 0;
    function typeEffect() {
        if (typedTarget && i < defaultText.length) {
            typedTarget.textContent += defaultText.charAt(i);
            i++;
            setTimeout(typeEffect, 20);
        }
    }
    typeEffect();
});

// Global Interactive Functions for Terminal
function runTerminalCmd(type) {
    const typedTarget = document.getElementById('terminal-typed');
    if (!typedTarget) return;

    if (type === 'skills') {
        typedTarget.textContent = `[SKILLS & TOOLS]\n-> Design: Figma, Wireframing, Prototyping\n-> Dev: HTML5, CSS3, JavaScript, Tailwind CSS\n-> Logic: SPK Decision Methodologies, MySQL`;
    } else if (type === 'org') {
        typedTarget.textContent = `[LEADERSHIP HIGHLIGHTS]\n-> Head of Sosmas (HIMA Ilkom Astasae)\n-> Vice Coord PR (Interface 2026)\n-> Steering Comm. (Lentera Kasih 2026)`;
    } else if (type === 'contact') {
        typedTarget.textContent = `[CONTACT DIRECTORY]\n-> Email: alyapujil12@gmail.com\n-> Status: Open for opportunities 🚀`;
    }
}