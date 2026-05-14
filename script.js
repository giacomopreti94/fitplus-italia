// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            // Update main cursor instantly
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add slight delay to follower for smooth effect
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover effect for interactive elements
        const interactables = document.querySelectorAll('a, button, input, .hover-lift');
        
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                follower.style.borderColor = 'rgba(164, 198, 57, 0.8)';
                follower.style.backgroundColor = 'rgba(164, 198, 57, 0.1)';
            });
            
            el.addEventListener('mouseleave', () => {
                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.borderColor = 'rgba(164, 198, 57, 0.4)';
                follower.style.backgroundColor = 'transparent';
            });
        });
    } else {
        // Hide custom cursors on touch devices
        cursor.style.display = 'none';
        follower.style.display = 'none';
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Animations
    const tlHero = gsap.timeline();
    
    tlHero.fromTo('.badge.fade-up', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
    .fromTo('.hero-title.fade-up',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
    )
    .fromTo('.hero-subtitle.fade-up',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
    )
    .fromTo('.hero-cta.fade-up',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
    )
    .fromTo('.hero-stats',
        { y: 20, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
    );

    // Parallax effect on hero background
    gsap.to('.hero-bg', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Reveal Text Animation (Headers)
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach(text => {
        gsap.fromTo(text,
            { y: 50, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: text,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Service Cards Stagger Animation
    gsap.fromTo('.service-card',
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".grid-3",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Feature List Stagger
    gsap.fromTo('.feature-list li',
        { x: -30, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".feature-list",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Mockup Card Animation
    gsap.fromTo('.mockup-card',
        { y: 50, opacity: 0, rotationX: 10 },
        {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".visual-content",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Chart Bars Stagger Animation (inside mockup)
    gsap.fromTo('.bar',
        { scaleY: 0, transformOrigin: "bottom center" },
        {
            scaleY: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.5)",
            scrollTrigger: {
                trigger: ".chart-mockup",
                start: "top 85%",
                toggleActions: "play none none reset"
            }
        }
    );

    // Club Cards Animation
    gsap.fromTo('.club-card',
        { y: 30, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".club-slider",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Form submission mock
    const leadForm = document.querySelector('.lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = leadForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Registrazione in corso...';
            lucide.createIcons();
            
            setTimeout(() => {
                btn.innerHTML = '<i data-lucide="check"></i> Posto Prenotato!';
                btn.classList.add('bg-success');
                lucide.createIcons();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('bg-success');
                    leadForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // Add spin animation dynamically for loading state
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
        .bg-success { background-color: #27c93f !important; color: white !important; }
    `;
    document.head.appendChild(style);
});
