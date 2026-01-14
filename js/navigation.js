/**
 * Navigation JavaScript - Handles navbar functionality
 */

const Navigation = (function() {
    // DOM Elements
    let navToggle = null;
    let navLinks = null;
    
    /**
     * Initialize navigation
     */
    function init() {
        navToggle = document.getElementById('navToggle');
        navLinks = document.querySelector('.nav-links');
        
        if (!navToggle || !navLinks) return;
        
        // Toggle mobile menu
        navToggle.addEventListener('click', toggleMenu);
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', handleOutsideClick);
        
        // Handle escape key
        document.addEventListener('keydown', handleEscapeKey);
    }
    
    /**
     * Toggle mobile menu
     */
    function toggleMenu() {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    }
    
    /**
     * Close mobile menu
     */
    function closeMenu() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    /**
     * Handle click outside menu
     */
    function handleOutsideClick(event) {
        if (!navLinks.classList.contains('active')) return;
        
        if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) {
            closeMenu();
        }
    }
    
    /**
     * Handle escape key press
     */
    function handleEscapeKey(event) {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    }
    
    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', init);
    
    // Public API
    return {
        toggle: toggleMenu,
        close: closeMenu
    };
})();
