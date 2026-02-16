document.addEventListener('DOMContentLoaded', () => {
    // Preloader / Opening Ceremony Handling
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Wait for the animation to finish + a small pause for premium feel
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.classList.remove('loading');
        }, 1300); // Shorter animation duration
    }

    // Scroll Animations using IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Track elements that should animate on scroll
    const scrollAnimateElements = document.querySelectorAll('.service-card, .testimonial-card, .info-card, .section-title');
    scrollAnimateElements.forEach(el => {
        el.style.opacity = '0'; // Ensure they are hidden initially
        observer.observe(el);
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
    }

    // Contact Form Handling with Formspree Integration
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalBtnText = btn.innerText;

            btn.innerText = 'Wird gesendet...';
            btn.disabled = true;

            const formData = new FormData(form);

            try {
                const response = await fetch("https://formspree.io/f/xojdnjja", {
                    method: "POST",
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    form.reset();
                    form.style.display = 'none';
                    successMsg.style.display = 'block';
                    successMsg.classList.add('animate-fade-in');
                } else {
                    const data = await response.json();
                    if (Object.hasOwn(data, 'errors')) {
                        alert(data["errors"].map(error => error["message"]).join(", "));
                    } else {
                        alert("Ups! Es gab ein Problem beim Senden Ihrer Nachricht.");
                    }
                    btn.innerText = originalBtnText;
                    btn.disabled = false;
                }
            } catch (error) {
                alert("Ups! Es gab ein Problem beim Senden Ihrer Nachricht.");
                btn.innerText = originalBtnText;
                btn.disabled = false;
            }
        });
    }
});

