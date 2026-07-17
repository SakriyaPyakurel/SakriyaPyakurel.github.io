/*
NAVIGATION & SCROLL LOGIC
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scrolling for Anchor Links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Get the height of the fixed navbar to offset the scroll position
                const navHeight = document.querySelector('.glass-nav').offsetHeight;
                
                // Calculate the exact position to scroll to
                const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Dynamic Navbar Styling on Scroll
    const nav = document.querySelector('.glass-nav');
    
    window.addEventListener('scroll', () => {
        // If scrolling past 50 pixels, hardening the glassmorphism
        if (window.scrollY > 50) {
            nav.style.borderBottom = '1px solid var(--border-color)';
            nav.style.backgroundColor = 'rgba(11, 15, 25, 0.9)';
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            // Revert to pure transparent glass at the very top
            nav.style.borderBottom = '1px solid transparent';
            nav.style.backgroundColor = 'rgba(11, 15, 25, 0.7)';
            nav.style.boxShadow = 'none';
        }
    });

    // 3. Mobile Navigation Toggle (Ready for future expansion)
    /* 
       If you add a hamburger menu icon for screens < 768px in index.html, 
       you can wire up the click event here to toggle a '.mobile-active' 
       class on the .nav-links container.
    */
});