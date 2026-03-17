/* ===========================
   SAPPHIRE & STONE - MAIN JAVASCRIPT
   Handles navigation, interactivity, and smooth scrolling
=========================== */

// ===========================
// MOBILE NAVIGATION TOGGLE
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu on button click
    navToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInside = nav.contains(event.target) || navToggle.contains(event.target);
        if (!isClickInside && nav.classList.contains('active')) {
            nav.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // ===========================
    // VIDEO GALLERY FILTERING
    // ===========================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('.video-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Update active button state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter video cards
            videoCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hidden');
                    // Trigger animation
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 10);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===========================
    // BACK TO TOP BUTTON
    // ===========================
    const backToTopBtn = document.getElementById('backToTop');

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('hidden');
        } else {
            backToTopBtn.classList.add('hidden');
        }
    });

    // Scroll to top when button is clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===========================
    // SCROLL REVEAL ANIMATION
    // ===========================
    function revealOnScroll() {
        const elements = document.querySelectorAll('.section-header, .story-block, .about-content');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('scroll-reveal');
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(element => {
            observer.observe(element);
        });
    }

    revealOnScroll();

    // ===========================
    // FORM SUBMISSION HANDLING (Optional)
    // ===========================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // The form will submit to Formspree by default
            // If you want to add custom handling, do it here
            console.log('Form submitted');
            // Form will automatically redirect after submission via Formspree
        });
    }

    // ===========================
    // ADD LINK ANIMATION
    // Subtle fade effect on internal links
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                // Smooth scroll is handled by CSS scroll-behavior
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===========================
    // HEADER STICKINESS EFFECT
    // Subtle shadow on scroll
    // ===========================
    const header = document.getElementById('header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 0) {
            header.style.boxShadow = '0 4px 12px rgba(44, 44, 44, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(44, 44, 44, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });

    // ===========================
    // LAZY LOAD IMAGES (if you add images later)
    // ===========================
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }

    // ===========================
    // CONSOLE MESSAGE
    // ===========================
    console.log('%cSapphire & Stone', 'font-size: 24px; font-weight: bold; color: #1e3a8a;');
    console.log('Welcome to the channel website. Happy gems hunting!');
});

// ===========================
// UTILITY: Smooth scroll fallback for older browsers
// ===========================
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Make smoothScroll globally accessible if needed
window.smoothScroll = smoothScroll;
