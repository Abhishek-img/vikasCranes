/**
 * Vikas Cranes - Main Application Script
 * Handles UI interactions, Swiper sliders, AOS animations, and modal dialogs.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }

    // 2. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true
        });
    }

    // 3. Initialize Swiper Sliders (Safely check if elements exist)
    if (typeof Swiper !== 'undefined') {
        // Hero Swiper
        if (document.querySelector('.heroSwiper')) {
            new Swiper('.heroSwiper', {
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
            });
        }

        // Product Swiper
        if (document.querySelector('.productSwiper')) {
            new Swiper('.productSwiper', {
                slidesPerView: 1,
                spaceBetween: 24,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.product-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.product-next',
                    prevEl: '.product-prev',
                },
                breakpoints: {
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 }
                }
            });
        }

        // Project Swiper
        if (document.querySelector('.projectSwiper')) {
            new Swiper('.projectSwiper', {
                slidesPerView: 1,
                spaceBetween: 24,
                autoplay: {
                    delay: 4000,
                },
                pagination: {
                    el: '.project-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.project-next',
                    prevEl: '.project-prev',
                },
                breakpoints: {
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 }
                }
            });
        }

        // Client Marquee Swiper (Continuous Linear Loop)
        if (document.querySelector('.clientSwiper')) {
            new Swiper('.clientSwiper', {
                slidesPerView: 2,
                spaceBetween: 24,
                loop: true,
                speed: 4000,
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                },
                allowTouchMove: false,
                breakpoints: {
                    640: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 6 }
                }
            });
        }

        // Testimonial Swiper
        if (document.querySelector('.testimonialSwiper')) {
            new Swiper('.testimonialSwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                autoplay: {
                    delay: 6000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.testimonial-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.testimonial-next',
                    prevEl: '.testimonial-prev',
                },
            });
        }
    }
});

// Global Interactive Functions

// Toggle Mobile Navigation Drawer
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// Quote Modal Dialog Controls
function openQuoteModal() {
    const modal = document.getElementById('quoteModal');
    if (modal) {
        const prodInput = document.getElementById('quoteProductName');
        if (prodInput) {
            prodInput.value = "General Crane Inquiry";
        }
        modal.classList.remove('hidden');
    }
}

function openQuoteModalWithProduct(productName) {
    const modal = document.getElementById('quoteModal');
    if (modal) {
        const prodInput = document.getElementById('quoteProductName');
        if (prodInput) {
            prodInput.value = productName;
        }
        modal.classList.remove('hidden');
    }
}

function closeQuoteModal() {
    const modal = document.getElementById('quoteModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function handleQuoteSubmit(e) {
    e.preventDefault();
    alert('Thank you! Your quote request has been submitted successfully to Vikas Cranes. Our engineering team will contact you shortly.');
    closeQuoteModal();
}

// Contact Form Handler
function handleContactSubmit(e) {
    e.preventDefault();
    alert('Thank you! Your inquiry has been submitted to Vikas Cranes. Our sales team will contact you promptly.');
    if (e.target && e.target.reset) {
        e.target.reset();
    }
}

// Gallery Lightbox Modal Controls
function openLightbox(src, caption) {
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    const modal = document.getElementById('lightboxModal');
    if (img && cap && modal) {
        img.src = src;
        cap.textContent = caption;
        modal.classList.remove('hidden');
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}
