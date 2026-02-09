/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Smooth Animations, Scroll Effects & Interactivity
   ============================================ */

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('.contact-form');

// ============================================
// MOBILE MENU TOGGLE
// ============================================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// SCROLL ANIMATION - Intersection Observer
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add random delay for staggered animation
            const delay = Math.random() * 0.2;
            entry.target.style.animationDelay = delay + 's';
            entry.target.classList.add('animate-on-scroll');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with animation class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// SCROLL INDICATOR - Hide on scroll
// ============================================
let scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.06)';
    }
});

// ============================================
// CONTACT FORM SUBMISSION
// ============================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validate form (basic validation)
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Show success message
        const formButton = contactForm.querySelector('button');
        const originalText = formButton.textContent;

        formButton.textContent = '✓ Message Sent Successfully!';
        formButton.style.background = 'linear-gradient(135deg, #00D9FF, #00B8CC)';
        formButton.disabled = true;

        // Reset form
        contactForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            formButton.textContent = originalText;
            formButton.style.background = '';
            formButton.disabled = false;
        }, 3000);

        // Log form data (In production, send to backend)
        console.log('Form Submission:', {
            name,
            email,
            subject,
            message,
            timestamp: new Date().toISOString()
        });
    });
}

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-dark)';
        }
    });
});

// ============================================
// SKILL TAG HOVER ANIMATION
// ============================================
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', function () {
        // Subtle scale animation on hover
        this.style.transform = 'scale(1.08)';
    });

    tag.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// ============================================
// PROJECT CARD INTERACTIONS
// ============================================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.setProperty('--animation-delay', `${index * 0.1}s`);

    // Add hover lift effect
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// ============================================
// TIMELINE HOVER EFFECTS
// ============================================
const timelineItems = document.querySelectorAll('.timeline-item, .edu-item');
timelineItems.forEach(item => {
    item.addEventListener('mouseenter', function () {
        this.style.transform = 'translateX(10px)';
    });

    item.addEventListener('mouseleave', function () {
        this.style.transform = 'translateX(0)';
    });
});

// ============================================
// CERTIFICATE CARD ANIMATIONS
// ============================================
const certCards = document.querySelectorAll('.cert-card');
certCards.forEach((card, index) => {
    // Create ripple effect on click
    card.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .cert-card {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(0, 102, 204, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// COUNTER ANIMATION FOR HIGHLIGHTS
// ============================================
const highlightNumbers = document.querySelectorAll('.highlight-number');
const counterObserverOptions = {
    threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const finalValue = parseInt(element.textContent);
            animateCounter(element, finalValue);
            counterObserver.unobserve(element);
        }
    });
}, counterObserverOptions);

highlightNumbers.forEach(number => {
    counterObserver.observe(number);
});

function animateCounter(element, finalValue) {
    let currentValue = 0;
    const increment = Math.ceil(finalValue / 30);
    const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue + '+';
            clearInterval(interval);
        } else {
            element.textContent = currentValue + '+';
        }
    }, 30);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }

    // Quick navigation with Alt + Number keys
    if (e.altKey) {
        const sectionMap = {
            '1': 'home',
            '2': 'about',
            '3': 'skills',
            '4': 'experience',
            '5': 'projects',
            '6': 'certifications',
            '7': 'education',
            '8': 'contact'
        };

        if (sectionMap[e.key]) {
            const section = document.getElementById(sectionMap[e.key]);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// ============================================
// PARALLAX EFFECT ON SCROLL
// ============================================
const heroSection = document.querySelector('.hero');
if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const parallaxElements = heroSection.querySelectorAll('.hero-visual');

        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        });
    });
}

// ============================================
// CURSOR MOVEMENT EFFECT
// ============================================
// Optional: Add subtle cursor movement tracking
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// ============================================
// PERFORMANCE OPTIMIZATION - Lazy Loading
// ============================================
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// PAGE LOAD ANIMATION
// ============================================
window.addEventListener('load', () => {
    // Fade in animation for page load
    document.body.style.opacity = '1';

    // Log performance
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time:', pageLoadTime + 'ms');
    }
});

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Focus management
const focusableElements = document.querySelectorAll(
    'button, a, input, textarea'
);

focusableElements.forEach(element => {
    element.addEventListener('focus', function () {
        this.style.outline = '2px solid var(--primary-color)';
        this.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', function () {
        this.style.outline = '';
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Smooth scroll polyfill for older browsers
 */
function smoothScrollPolyfill() {
    if (!('scrollBehavior' in document.documentElement.style)) {
        // Polyfill for older browsers
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'auto',
                        block: 'start'
                    });
                }
            });
        });
    }
}

smoothScrollPolyfill();

// ============================================
// PRINT OPTIMIZATION
// ============================================
window.addEventListener('beforeprint', () => {
    console.log('Document prepared for printing');
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log(
    '%cWelcome to Ramesh Bala P.R\'s Portfolio!',
    'font-size: 20px; color: #0066CC; font-weight: bold;'
);
console.log(
    '%cPowered by HTML5, CSS3 & Vanilla JavaScript',
    'font-size: 14px; color: #00D9FF;'
);
console.log(
    '%cKeyboard Shortcuts: Alt + 1-8 to navigate sections',
    'font-size: 12px; color: #6B7280;'
);

// ============================================
// ENVIRONMENT DETECTION
// ============================================
const isLocalhost = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1';
const isProduction = window.location.protocol === 'https:';

if (isLocalhost) {
    console.log('%cDevelopment Mode', 'color: #F59E0B;');
} else if (isProduction) {
    console.log('%cProduction Mode (HTTPS)', 'color: #10B981;');
}

// ============================================
// DARK MODE SUPPORT (Optional)
// ============================================
// Check for system dark mode preference
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Listen for system dark mode changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (e.matches) {
        console.log('Dark mode activated');
    } else {
        console.log('Light mode activated');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully');
});
