/**
 * Main JavaScript - Shared utilities and initialization
 */

// ===== CONSTANTS =====
const ANIMATION_DURATION = 300;

// ===== UTILITY FUNCTIONS =====
const Utils = {
    /**
     * Add fade-in animation to elements
     */
    animateElements: function(selector, delay = 100) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            setTimeout(() => {
                el.style.transition = `opacity 0.5s ease, transform 0.5s ease`;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * delay);
        });
    },

    /**
     * Smooth scroll to element
     */
    scrollTo: function(element, offset = 100) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    },

    /**
     * Check if element is in viewport
     */
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    /**
     * Debounce function
     */
    debounce: function(func, wait) {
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
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Animate elements on page load
    Utils.animateElements('.feature-card', 150);
    Utils.animateElements('.content-section', 200);
    Utils.animateElements('.step-item', 150);
    
    // Add scroll listener for navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', Utils.debounce(function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, 10));
    }
    
    console.log('🎓 EduLearn - Website loaded successfully!');
});

// Export for use in other modules
window.Utils = Utils;
