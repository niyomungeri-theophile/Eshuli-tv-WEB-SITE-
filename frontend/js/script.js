// ================================
// NAVIGATION - HAMBURGER MENU
// ================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle hamburger menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ================================
// SMOOTH SCROLLING
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// SCROLL ANIMATIONS
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// ================================
// BUTTON CLICK HANDLERS
// ================================
const primaryButtons = document.querySelectorAll('.btn-primary');

primaryButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent.includes('Get Started') || button.textContent.includes('Start Learning')) {
            showNotification('Welcome! Sign-up functionality coming soon.');
        }
    });
});

const secondaryButtons = document.querySelectorAll('.btn-secondary');

secondaryButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent.includes('Learn More')) {
            smoothScroll('#features');
        } else if (button.textContent.includes('Schedule Demo')) {
            showNotification('Demo scheduling functionality coming soon.');
        }
    });
});

// ================================
// NOTIFICATION FUNCTION (IMPROVED)
// ================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'error' ? '#ff6b6b' : '#28a745';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        max-width: 400px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ================================
// SMOOTH SCROLL FUNCTION
// ================================
function smoothScroll(targetSelector) {
    const target = document.querySelector(targetSelector);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ================================
// ACTIVE NAV LINK INDICATOR
// ================================
const sections = document.querySelectorAll('section, header');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + current) {
            item.classList.add('active');
        }
    });
});

// Add some animations to keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .animate-in {
        animation: fadeInUp 0.6s ease forwards !important;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .nav-link.active {
        color: var(--primary-color);
        border-bottom: 3px solid var(--primary-color);
        padding-bottom: 5px;
    }
`;
document.head.appendChild(style);

// ================================
// CONSOLE WELCOME MESSAGE
// ================================
console.log('%c Welcome to Eshuli Technology Ltd! ', 'background: #00FF00; color: #1a1a1a; font-size: 16px; padding: 10px;');
console.log('🎓 Transforming Education in Rwanda through Digital Innovation');

// ================================
// CONTACT FORM HANDLING
// ================================
import { submitContactForm } from './firebase-auth.js';

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const service = contactForm.querySelector('select').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Submit to Firebase
        const result = await submitContactForm({
            name,
            email,
            phone,
            service,
            message
        });
        
        // Handle response
        if (result.success) {
            showNotification(`Thank you ${name}! Your message has been sent successfully. We'll contact you at ${email} soon.`);
            contactForm.reset();
        } else {
            showNotification(`Error: ${result.error}`, 'error');
        }
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}
