// ===================================
// Smooth Scroll & Navigation
// ===================================

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class for background
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
    updateScrollProgress();
});

// Scroll progress bar
function updateScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
}

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section');
const navLinksAll = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ===================================
// Mobile Menu Toggle
// ===================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', 
        hamburger.classList.contains('active'));
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===================================
// Scroll Animations (Intersection Observer)
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.add('fade-in');
            
            // Trigger About section stat counters
            if (entry.target.classList.contains('about-stats')) {
                animateAboutStats();
            }
            
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.2}s`;
    fadeInObserver.observe(card);
});

// Observe stat cards
document.querySelectorAll('.stat-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.15}s`;
    fadeInObserver.observe(card);
});

// ===================================
// Counter Animation for Statistics
// ===================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// ===================================
// 3D Tilt Effect for Feature Cards
// ===================================

class TiltCard {
    constructor(element) {
        this.element = element;
        this.width = element.offsetWidth;
        this.height = element.offsetHeight;
        this.init();
    }
    
    init() {
        this.element.addEventListener('mousemove', (e) => this.handleMove(e));
        this.element.addEventListener('mouseleave', () => this.handleLeave());
    }
    
    handleMove(e) {
        const rect = this.element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.element.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(10px)
        `;
    }
    
    handleLeave() {
        this.element.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateZ(0px)
        `;
    }
}

// Initialize tilt effect on feature cards
document.querySelectorAll('[data-tilt]').forEach(card => {
    new TiltCard(card);
});

// ===================================
// Button Ripple Effect
// ===================================

function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    const rect = button.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple effect to buttons
document.querySelectorAll('.primary-button, .secondary-button, .card-button').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add ripple styles dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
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

// ===================================
// Parallax Effect on Hero Section
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-icon');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
    
    // Parallax for gradient orbs
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, index) => {
        const speed = 0.3 + (index * 0.05);
        const yPos = scrolled * speed;
        orb.style.transform = `translateY(${yPos}px)`;
    });
});

// ===================================
// Dynamic Gradient Background Animation
// ===================================

let gradientAngle = 0;

function animateGradient() {
    gradientAngle = (gradientAngle + 0.5) % 360;
    
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');
    
    if (orb1) {
        orb1.style.filter = `blur(100px) hue-rotate(${gradientAngle}deg)`;
    }
    
    requestAnimationFrame(animateGradient);
}

// Start gradient animation
animateGradient();

// ===================================
// Waste Management Fill Animation
// ===================================

const fillLevels = document.querySelectorAll('.fill-level');

fillLevels.forEach(fill => {
    let currentLevel = 70;
    let increasing = true;
    
    setInterval(() => {
        if (increasing) {
            currentLevel += 1;
            if (currentLevel >= 90) increasing = false;
        } else {
            currentLevel -= 1;
            if (currentLevel <= 70) increasing = true;
        }
        fill.style.width = currentLevel + '%';
    }, 50);
});

// ===================================
// Newsletter Form Handler
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        const email = input.value;
        
        if (email) {
            // Show success message (placeholder)
            const button = newsletterForm.querySelector('button');
            const originalContent = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.background = 'linear-gradient(135deg, #10b981, #14b8a6)';
            
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.style.background = '';
                input.value = '';
            }, 2000);
        }
    });
}

// ===================================
// Smooth Card Entrance on Load
// ===================================

window.addEventListener('load', () => {
    document.querySelectorAll('.feature-card, .stat-card').forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
        }, index * 100);
    });
});

// ===================================
// Icon Animations on Hover
// ===================================

document.querySelectorAll('.card-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// ===================================
// Traffic Light Animation
// ===================================

const trafficIcons = document.querySelectorAll('.card-icon.traffic i');

trafficIcons.forEach(icon => {
    let colorIndex = 0;
    const colors = ['#ef4444', '#fbbf24', '#10b981'];
    
    setInterval(() => {
        colorIndex = (colorIndex + 1) % colors.length;
        icon.style.color = colors[colorIndex];
    }, 2000);
});

// ===================================
// Keyboard Navigation Enhancement
// ===================================

document.addEventListener('keydown', (e) => {
    // Press 'Escape' to close mobile menu
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===================================
// Performance: Lazy Load Images (if any)
// ===================================

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for older browsers
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Console Welcome Message
// ===================================

console.log(
    '%c🌆 Smart City IoT Platform',
    'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #00d4ff, #a855f7); -webkit-background-clip: text; color: transparent;'
);
console.log(
    '%cWelcome to the future of urban living!',
    'font-size: 14px; color: #00d4ff;'
);

// ===================================
// Accessibility: Focus Management
// ===================================

// Add visible focus for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ===================================
// Hero CTA Buttons Actions
// ===================================

document.querySelectorAll('.hero-buttons button').forEach(button => {
    button.addEventListener('click', function() {
        if (this.textContent.includes('Explore')) {
            // Scroll to features
            document.getElementById('features').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        } else if (this.textContent.includes('Demo')) {
            // Placeholder for demo video/modal
            console.log('Demo video would open here');
        }
    });
});

// ===================================
// Card Learn More Actions
// ===================================

document.querySelectorAll('.card-button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.feature-card');
        const title = card.querySelector('.card-title').textContent;
        
        // Placeholder - could open modal or navigate
        console.log(`Learn more about: ${title}`);
        
        // Visual feedback
        this.innerHTML = '<i class="fas fa-check"></i> Coming Soon';
        setTimeout(() => {
            this.innerHTML = 'Learn More <i class="fas fa-arrow-right"></i>';
        }, 2000);
    });
});

// ===================================
// Random Particle Movement (Optional Enhancement)
// ===================================

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: rgba(0, 212, 255, 0.5);
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        animation: particle-float ${5 + Math.random() * 5}s linear infinite;
        z-index: 0;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Create particles periodically
setInterval(createParticle, 500);

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particle-float {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// ===================================
// Initialize Everything
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Smart City IoT Platform loaded successfully');
    updateScrollProgress();
    updateActiveLink();
});

// ===================================
// Error Handling
// ===================================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ===================================
// Responsive: Update on Resize
// ===================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }, 250);
});

// ===================================
// Loading Screen
// ===================================

window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('loaded');
    }, 2000);
});

// ===================================
// Back to Top Button
// ===================================

const backToTopBtn = document.getElementById('backToTop');
const progressRingCircle = document.querySelector('.progress-ring-circle');
const circumference = 2 * Math.PI * 27; // radius is 27

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Show/hide button
    if (scrollTop > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
    
    // Update progress ring
    const offset = circumference - (scrollPercent / 100) * circumference;
    progressRingCircle.style.strokeDashoffset = offset;
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// Testimonials Carousel
// ===================================

let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
            card.classList.add('active');
        }
    });
    
    indicators.forEach((indicator, i) => {
        indicator.classList.remove('active');
        if (i === index) {
            indicator.classList.add('active');
        }
    });
    
    currentTestimonial = index;
}

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showTestimonial(index);
    });
});

// Auto-advance testimonials
let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Pause auto-advance on hover
const testimonialsCarousel = document.querySelector('.testimonials-carousel');
testimonialsCarousel.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

testimonialsCarousel.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
});

// ===================================
// Trust Indicators Counter Animation
// ===================================

const trustObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target, 1500);
            trustObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.trust-number').forEach(num => {
    trustObserver.observe(num);
});

// ===================================
// Enhanced Particle System
// ===================================

function createEnhancedParticle() {
    const particle = document.createElement('div');
    const colors = ['#00d4ff', '#a855f7', '#06b6d4', '#10b981'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    particle.className = 'enhanced-particle';
    particle.style.cssText = `
        position: fixed;
        width: ${2 + Math.random() * 4}px;
        height: ${2 + Math.random() * 4}px;
        background: ${randomColor};
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        animation: enhanced-particle-float ${5 + Math.random() * 5}s linear infinite;
        box-shadow: 0 0 ${5 + Math.random() * 10}px ${randomColor};
        z-index: 0;
        opacity: ${0.3 + Math.random() * 0.5};
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Create particles less frequently for better performance
setInterval(createEnhancedParticle, 1000);

// ===================================
// Keyboard Shortcuts
// ===================================

document.addEventListener('keydown', (e) => {
    // Press 'H' to go home
    if (e.key === 'h' || e.key === 'H') {
        if (!e.target.matches('input, textarea')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
    
    // Press 'F' to go to features
    if (e.key === 'f' || e.key === 'F') {
        if (!e.target.matches('input, textarea')) {
            document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ===================================
// Magnetic Button Effect
// ===================================

document.querySelectorAll('.primary-button, .secondary-button').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0)';
    });
});

// ===================================
// Cursor Trail Effect
// ===================================

let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (cursorTrail.length > maxTrailLength) {
        cursorTrail.shift();
    }
    
    // Clean up old trail points
    cursorTrail = cursorTrail.filter(point => Date.now() - point.time < 1000);
});

// ===================================
// Easter Egg: Konami Code
// ===================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    console.log('%c🎉 EASTER EGG ACTIVATED!', 'font-size: 30px; color: #00d4ff; font-weight: bold;');
    console.log('%cYou found the secret! Welcome to the future of smart cities!', 'font-size: 16px; color: #a855f7;');
    
    // Create celebration effect
    for (let i = 0; i < 50; i++) {
        setTimeout(() => createEnhancedParticle(), i * 50);
    }
}

// ===================================
// Console Welcome Art
// ===================================

console.log('%c███████╗███╗   ███╗ █████╗ ██████╗ ████████╗ ██████╗██╗████████╗██╗   ██╗', 'color: #00d4ff');
console.log('%c██╔════╝████╗ ████║██╔══██╗██╔══██╗╚══██╔══╝██╔════╝██║╚══██╔══╝╚██╗ ██╔╝', 'color: #00d4ff');
console.log('%c███████╗██╔████╔██║███████║██████╔╝   ██║   ██║     ██║   ██║    ╚████╔╝ ', 'color: #06b6d4');
console.log('%c╚════██║██║╚██╔╝██║██╔══██║██╔══██╗   ██║   ██║     ██║   ██║     ╚██╔╝  ', 'color: #10b981');
console.log('%c███████║██║ ╚═╝ ██║██║  ██║██║  ██║   ██║   ╚██████╗██║   ██║      ██║   ', 'color: #a855f7');
console.log('%c╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝    ╚═════╝╚═╝   ╚═╝      ╚═╝   ', 'color: #a855f7');
console.log('%c\n💡 Welcome, Developer! Looking for something? Try the Konami Code... ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 14px; color: #94a3b8');

// ===================================
// ADVANCED FEATURES JAVASCRIPT
// ===================================

// ===================================
// Live IoT Dashboard
// ===================================

const dashboardMetrics = {
    activeDevices: { current: 0, target: 15847, increment: 237 },
    dataProcessed: { current: 0, target: 2847, increment: 43 },
    energySaved: { current: 0, target: 67, increment: 1 },
    efficiency: { current: 0, target: 94.8, increment: 1.4 }
};

function animateValue(element, start, end, duration, suffix = '') {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = suffix === '%' 
            ? current.toFixed(1) + suffix 
            : Math.floor(current).toLocaleString() + suffix;
    }, 16);
}

function updateDashboardMetrics() {
    const metrics = document.querySelectorAll('.dashboard-metric-value');
    
    if (metrics.length > 0) {
        // Active Devices
        const newActiveDevices = dashboardMetrics.activeDevices.target + Math.floor(Math.random() * 1000 - 500);
        animateValue(metrics[0], dashboardMetrics.activeDevices.current, newActiveDevices, 1500);
        dashboardMetrics.activeDevices.current = newActiveDevices;
        
        // Data Processed (GB)
        const newDataProcessed = dashboardMetrics.dataProcessed.target + Math.floor(Math.random() * 200 - 100);
        animateValue(metrics[1], dashboardMetrics.dataProcessed.current, newDataProcessed, 1500, ' GB');
        dashboardMetrics.dataProcessed.current = newDataProcessed;
        
        // Energy Saved (%)
        const newEnergySaved = Math.min(99, dashboardMetrics.energySaved.target + Math.floor(Math.random() * 6 - 3));
        animateValue(metrics[2], dashboardMetrics.energySaved.current, newEnergySaved, 1500, '%');
        dashboardMetrics.energySaved.current = newEnergySaved;
        
        // System Efficiency (%)
        const newEfficiency = Math.min(99.9, dashboardMetrics.efficiency.target + (Math.random() * 2 - 1));
        animateValue(metrics[3], dashboardMetrics.efficiency.current, newEfficiency, 1500, '%');
        dashboardMetrics.efficiency.current = newEfficiency;
    }
}

// Initialize dashboard with starting values
function initializeDashboard() {
    const metrics = document.querySelectorAll('.dashboard-metric-value');
    if (metrics.length > 0) {
        animateValue(metrics[0], 0, dashboardMetrics.activeDevices.target, 2000);
        animateValue(metrics[1], 0, dashboardMetrics.dataProcessed.target, 2000, ' GB');
        animateValue(metrics[2], 0, dashboardMetrics.energySaved.target, 2000, '%');
        animateValue(metrics[3], 0, dashboardMetrics.efficiency.target, 2000, '%');
        
        dashboardMetrics.activeDevices.current = dashboardMetrics.activeDevices.target;
        dashboardMetrics.dataProcessed.current = dashboardMetrics.dataProcessed.target;
        dashboardMetrics.energySaved.current = dashboardMetrics.energySaved.target;
        dashboardMetrics.efficiency.current = dashboardMetrics.efficiency.target;
    }
}

// Update dashboard every 3 seconds
setInterval(updateDashboardMetrics, 3000);

// Initialize on load
window.addEventListener('load', initializeDashboard);

// ===================================
// ROI Calculator
// ===================================

function calculateROI() {
    const population = parseInt(document.getElementById('population').value);
    const budget = parseInt(document.getElementById('budget').value);
    const implementation = parseInt(document.getElementById('implementation').value);
    
    // Update slider value displays
    document.getElementById('populationValue').textContent = population.toLocaleString();
    document.getElementById('budgetValue').textContent = `$${budget.toLocaleString()}M`;
    document.getElementById('implementationValue').textContent = `${implementation} months`;
    
    // Calculate results based on realistic formulas
    const energySavings = Math.floor(budget * 0.15 * (population / 100000));
    const efficiencyGain = Math.min(95, 45 + (implementation * 2) + (budget / 100));
    const paybackPeriod = Math.max(1.5, 8 - (budget / 500) - (implementation / 10)).toFixed(1);
    const co2Reduction = Math.floor(population * 0.5 * (budget / 100));
    
    // Display results
    document.getElementById('energySavings').textContent = `$${energySavings.toLocaleString()}`;
    document.getElementById('efficiencyGain').textContent = `${efficiencyGain.toFixed(1)}%`;
    document.getElementById('paybackPeriod').textContent = `${paybackPeriod} years`;
    document.getElementById('co2Reduction').textContent = `${co2Reduction.toLocaleString()} tons`;
    
    // Show results section with animation
    const resultsSection = document.querySelector('.roi-results');
    resultsSection.style.display = 'grid';
    resultsSection.style.animation = 'fadeInUp 0.6s ease-out';
    
    // Trigger achievement
    unlockAchievement('calculator', 'Financial Planner', 'Calculated ROI for your smart city project');
}

// Add event listeners to sliders
document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateROI);
    }
    
    // Update slider values in real-time
    const sliders = ['population', 'budget', 'implementation'];
    sliders.forEach(id => {
        const slider = document.getElementById(id);
        if (slider) {
            slider.addEventListener('input', () => {
                const value = parseInt(slider.value);
                if (id === 'population') {
                    document.getElementById('populationValue').textContent = value.toLocaleString();
                } else if (id === 'budget') {
                    document.getElementById('budgetValue').textContent = `$${value.toLocaleString()}M`;
                } else if (id === 'implementation') {
                    document.getElementById('implementationValue').textContent = `${value} months`;
                }
            });
        }
    });
});

// ===================================
// Global City Explorer
// ===================================

let currentFilter = 'all';

function filterCities(region) {
    currentFilter = region;
    const cityCards = document.querySelectorAll('.city-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.region === region) {
            btn.classList.add('active');
        }
    });
    
    // Filter cards
    cityCards.forEach(card => {
        if (region === 'all' || card.dataset.region === region) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Trigger achievement on first filter use
    if (region !== 'all') {
        unlockAchievement('explorer', 'World Explorer', 'Filtered cities by region');
    }
}

// Add event listeners to filter buttons
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterCities(btn.dataset.region);
        });
    });
});

// ===================================
// AI Chatbot "Citi"
// ===================================

const chatbotResponses = {
    greetings: [
        "Hello! I'm Citi, your smart city assistant. How can I help you today?",
        "Hi there! Ready to explore the future of urban living?",
        "Welcome! I'm here to answer all your smart city questions."
    ],
    benefits: [
        "Smart cities offer numerous benefits: reduced energy consumption (up to 30%), improved traffic flow (25% faster commutes), enhanced public safety with real-time monitoring, and better quality of life for residents!",
        "The main advantages include: environmental sustainability, cost savings for municipalities, data-driven decision making, and improved citizen services. It's a win-win for everyone!"
    ],
    technology: [
        "We use cutting-edge IoT sensors, AI analytics, 5G connectivity, and cloud computing to create an integrated urban ecosystem. Everything communicates in real-time!",
        "Our platform leverages machine learning for predictive maintenance, computer vision for traffic management, and big data analytics for resource optimization."
    ],
    cost: [
        "Implementation costs vary by city size, but typically range from $5M-$50M for initial deployment. The ROI is usually realized within 3-5 years through energy savings and efficiency gains. Try our ROI Calculator above!",
        "Smart city investments pay for themselves! Cities typically save 15-30% on energy costs, 20% on maintenance, and see a 25% improvement in service efficiency."
    ],
    default: [
        "That's a great question! Our smart city solutions are designed to be flexible and scalable. Would you like to know more about specific features?",
        "I'd love to help you with that! Feel free to ask about benefits, technology, costs, or implementation strategies.",
        "Interesting question! Smart cities are all about using technology to improve urban life. What specific aspect interests you most?"
    ]
};

let chatHistory = [];
let isChatbotOpen = false;

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    isChatbotOpen = !isChatbotOpen;
    
    if (isChatbotOpen) {
        chatbot.style.display = 'flex';
        chatbot.style.animation = 'fadeInUp 0.3s ease-out';
        
        // Send welcome message if first time
        if (chatHistory.length === 0) {
            setTimeout(() => {
                addBotMessage(chatbotResponses.greetings[0]);
            }, 500);
        }
    } else {
        chatbot.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            chatbot.style.display = 'none';
        }, 300);
    }
}

function addBotMessage(message) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">${message}</div>
    `;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    chatHistory.push({ type: 'bot', message });
}

function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">${message}</div>
        <div class="message-avatar">👤</div>
    `;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    chatHistory.push({ type: 'user', message });
}

function getRandomResponse(category) {
    const responses = chatbotResponses[category];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return getRandomResponse('greetings');
    } else if (message.includes('benefit') || message.includes('advantage') || message.includes('why')) {
        return getRandomResponse('benefits');
    } else if (message.includes('technology') || message.includes('tech') || message.includes('how') || message.includes('work')) {
        return getRandomResponse('technology');
    } else if (message.includes('cost') || message.includes('price') || message.includes('expensive') || message.includes('roi')) {
        return getRandomResponse('cost');
    } else {
        return getRandomResponse('default');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addUserMessage(message);
    input.value = '';
    
    // Show typing indicator
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <span></span><span></span><span></span>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate thinking time and respond
    setTimeout(() => {
        typingDiv.remove();
        const response = getBotResponse(message);
        addBotMessage(response);
        
        // Trigger achievement
        if (chatHistory.filter(m => m.type === 'user').length === 1) {
            unlockAchievement('chatbot', 'Conversation Starter', 'Had your first chat with Citi');
        }
    }, 1000 + Math.random() * 1000);
}

// Chatbot event listeners
document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chatToggle');
    const chatClose = document.getElementById('chatClose');
    const chatSend = document.getElementById('chatSend');
    const chatInput = document.getElementById('chatInput');
    
    if (chatToggle) {
        chatToggle.addEventListener('click', toggleChatbot);
    }
    
    if (chatClose) {
        chatClose.addEventListener('click', toggleChatbot);
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
});

// ===================================
// Theme Customizer
// ===================================

let isCustomizerOpen = false;
const themes = {
    default: { primary: '#00d4ff', secondary: '#a855f7', accent: '#06b6d4' },
    ocean: { primary: '#0ea5e9', secondary: '#06b6d4', accent: '#0284c7' },
    forest: { primary: '#10b981', secondary: '#059669', accent: '#047857' },
    sunset: { primary: '#f59e0b', secondary: '#ef4444', accent: '#dc2626' },
    purple: { primary: '#a855f7', secondary: '#8b5cf6', accent: '#7c3aed' }
};

function toggleCustomizer() {
    const customizer = document.getElementById('themeCustomizer');
    isCustomizerOpen = !isCustomizerOpen;
    
    if (isCustomizerOpen) {
        customizer.style.transform = 'translateX(0)';
    } else {
        customizer.style.transform = 'translateX(100%)';
    }
}

function changeTheme(themeName) {
    const theme = themes[themeName];
    const root = document.documentElement;
    
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--accent', theme.accent);
    
    // Update active button
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.theme-option').classList.add('active');
    
    // Trigger achievement
    if (themeName !== 'default') {
        unlockAchievement('theme', 'Style Master', 'Customized your theme');
    }
}

function changeAnimationSpeed(speed) {
    const root = document.documentElement;
    const speedMap = {
        slow: '1.5',
        normal: '1',
        fast: '0.5'
    };
    
    root.style.setProperty('--animation-speed', speedMap[speed]);
    
    // Update active button
    document.querySelectorAll('.speed-option').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function toggleReducedMotion() {
    const checkbox = event.target;
    const root = document.documentElement;
    
    if (checkbox.checked) {
        root.style.setProperty('--animation-speed', '0');
        document.body.style.setProperty('animation', 'none');
    } else {
        root.style.setProperty('--animation-speed', '1');
        document.body.style.removeProperty('animation');
    }
}

function toggleHighContrast() {
    const checkbox = event.target;
    document.body.classList.toggle('high-contrast', checkbox.checked);
}

// Theme customizer event listeners
document.addEventListener('DOMContentLoaded', () => {
    const customizerToggle = document.getElementById('customizerToggle');
    const customizerClose = document.getElementById('customizerClose');
    
    if (customizerToggle) {
        customizerToggle.addEventListener('click', toggleCustomizer);
    }
    
    if (customizerClose) {
        customizerClose.addEventListener('click', toggleCustomizer);
    }
    
    // Theme buttons
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.addEventListener('click', () => {
            changeTheme(btn.dataset.theme);
        });
    });
    
    // Speed buttons
    document.querySelectorAll('.speed-option').forEach(btn => {
        btn.addEventListener('click', () => {
            changeAnimationSpeed(btn.dataset.speed);
        });
    });
    
    // Accessibility toggles
    const reducedMotion = document.getElementById('reducedMotion');
    const highContrast = document.getElementById('highContrast');
    
    if (reducedMotion) {
        reducedMotion.addEventListener('change', toggleReducedMotion);
    }
    
    if (highContrast) {
        highContrast.addEventListener('change', toggleHighContrast);
    }
});

// ===================================
// Achievement System
// ===================================

const achievements = {
    scroll: { unlocked: false, title: 'Explorer', description: 'Scrolled through all sections' },
    calculator: { unlocked: false, title: 'Financial Planner', description: 'Calculated ROI' },
    explorer: { unlocked: false, title: 'World Explorer', description: 'Filtered cities' },
    chatbot: { unlocked: false, title: 'Conversation Starter', description: 'Chatted with Citi' },
    theme: { unlocked: false, title: 'Style Master', description: 'Customized theme' },
    konami: { unlocked: false, title: 'Secret Finder', description: 'Found easter egg' }
};

function unlockAchievement(id, title, description) {
    if (achievements[id] && !achievements[id].unlocked) {
        achievements[id].unlocked = true;
        showAchievementNotification(title, description);
        updateProgressTracker();
    }
}

function showAchievementNotification(title, description) {
    const notification = document.getElementById('achievementNotification');
    const titleEl = notification.querySelector('.achievement-title');
    const descEl = notification.querySelector('.achievement-description');
    
    titleEl.textContent = title;
    descEl.textContent = description;
    
    notification.style.display = 'flex';
    notification.style.animation = 'slideInRight 0.5s ease-out';
    
    // Play sound effect (if you have one)
    // new Audio('achievement.mp3').play();
    
    // Hide after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 500);
    }, 4000);
}

// ===================================
// Progress Tracker
// ===================================

function updateProgressTracker() {
    const unlockedCount = Object.values(achievements).filter(a => a.unlocked).length;
    const totalCount = Object.keys(achievements).length;
    const percentage = (unlockedCount / totalCount) * 100;
    
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill && progressText) {
        progressFill.style.width = percentage + '%';
        progressText.textContent = `${unlockedCount}/${totalCount}`;
    }
}

// Track scroll achievement
let sectionsViewed = new Set();

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
            sectionsViewed.add(section.id);
        }
    });
    
    // Unlock achievement if viewed most sections
    if (sectionsViewed.size >= 6 && !achievements.scroll.unlocked) {
        unlockAchievement('scroll', 'Explorer', 'Scrolled through all sections');
    }
});

// Update konami code to trigger achievement
const originalActivateEasterEgg = activateEasterEgg;
activateEasterEgg = function() {
    originalActivateEasterEgg();
    unlockAchievement('konami', 'Secret Finder', 'Found the easter egg');
};

// Initialize progress tracker
window.addEventListener('load', updateProgressTracker);

// ===================================
// About Section Stats Animation
// ===================================

let aboutStatsAnimated = false;

function animateAboutStats() {
    if (aboutStatsAnimated) return;
    aboutStatsAnimated = true;
    
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Observe About stats section
const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    fadeInObserver.observe(aboutStats);
}

// ===================================
// CTA Button Handlers
// ===================================

// Handle all "Get Started" buttons
document.querySelectorAll('.cta-button, .btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Get Started') || this.textContent.includes('Start Free Trial')) {
            e.preventDefault();
            
            // Show success message
            const message = document.createElement('div');
            message.className = 'cta-message';
            message.innerHTML = `
                <div class="message-content">
                    <i class="fas fa-check-circle"></i>
                    <h3>Welcome Aboard!</h3>
                    <p>Thank you for your interest. Our team will contact you shortly.</p>
                </div>
            `;
            message.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, rgba(0, 212, 255, 0.95), rgba(168, 85, 247, 0.95));
                backdrop-filter: blur(20px);
                padding: 40px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                z-index: 10000;
                text-align: center;
                animation: fadeInUp 0.5s ease-out;
            `;
            
            document.body.appendChild(message);
            
            // Remove after 3 seconds
            setTimeout(() => {
                message.style.animation = 'fadeOut 0.5s ease-out';
                setTimeout(() => message.remove(), 500);
            }, 3000);
        }
    });
});

// Handle "Schedule Demo" and "Watch Demo" buttons
document.querySelectorAll('.btn-secondary, .secondary-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Demo') || this.textContent.includes('Watch')) {
            e.preventDefault();
            
            // Trigger chatbot with demo query
            if (!isChatbotOpen) {
                toggleChatbot();
            }
            
            setTimeout(() => {
                const demoMessage = "I'd like to schedule a demo";
                document.getElementById('chatInput').value = demoMessage;
                sendChatMessage();
            }, 500);
        }
    });
});

// ===================================
// Keyboard Shortcuts
// ===================================

document.addEventListener('keydown', (e) => {
    // Press 'C' to toggle chatbot
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey) {
        const activeElement = document.activeElement;
        // Don't trigger if user is typing in an input
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
            toggleChatbot();
        }
    }
    
    // Press 'T' to toggle theme customizer
    if (e.key === 't' && !e.ctrlKey && !e.metaKey) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
            toggleCustomizer();
        }
    }
    
    // Press Escape to close overlays
    if (e.key === 'Escape') {
        if (isChatbotOpen) toggleChatbot();
        if (isCustomizerOpen) toggleCustomizer();
    }
});

// ===================================
// Page Performance & Loading
// ===================================

// Add smooth reveal to all sections on load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Log performance metrics
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`%c⚡ Page loaded in ${pageLoadTime}ms`, 'color: #00d4ff; font-size: 14px;');
    }
});

// Add subtle animations to links on hover
document.querySelectorAll('a:not(.nav-link)').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// ===================================
// Console Easter Egg Enhancement
// ===================================

console.log('%c\n🎯 Developer Tips:', 'color: #a855f7; font-size: 16px; font-weight: bold;');
console.log('%c• Press "C" to toggle chatbot', 'color: #00d4ff; font-size: 12px;');
console.log('%c• Press "T" to open theme customizer', 'color: #00d4ff; font-size: 12px;');
console.log('%c• Try the ROI Calculator to see instant results', 'color: #00d4ff; font-size: 12px;');
console.log('%c• Explore cities in the Global City Explorer', 'color: #00d4ff; font-size: 12px;');
console.log('%c• Complete actions to unlock achievements', 'color: #00d4ff; font-size: 12px;');

