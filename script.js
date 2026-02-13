/* ============================================
 * PORTFOLIO WEBSITE - JAVASCRIPT
 * Handles dynamic content and interactivity
 * ============================================ */

// Skills data - extracted and cleaned from user input
const skillsData = [
    { name: 'C', icon: '⚡' },
    { name: 'C++', icon: '📚' },
    { name: 'HTML', icon: '🌐' },
    { name: 'JavaScript', icon: '✨' },
    { name: 'CSS', icon: '🎨' }
];

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    populateSkills();
    setupSmoothScroll();
    setupNavInteractivity();
});

/* ============================================
 * POPULATE SKILLS GRID
 * Dynamically creates skill cards from data
 * ============================================ */

function populateSkills() {
    const skillsGrid = document.querySelector('.skills-grid');
    
    // Clear existing content
    skillsGrid.innerHTML = '';
    
    // Create a skill card for each skill
    skillsData.forEach((skill, index) => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.style.animationDelay = `${index * 0.1}s`;
        
        skillCard.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <div class="skill-name">${skill.name}</div>
        `;
        
        skillsGrid.appendChild(skillCard);
    });
}

/* ============================================
 * SMOOTH SCROLL NAVIGATION
 * Adds smooth scrolling behavior to nav links
 * ============================================ */

function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section ID
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll to the target section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ============================================
 * NAVIGATION INTERACTIVITY
 * Highlights active nav link based on scroll
 * ============================================ */

function setupNavInteractivity() {
    // Intersection Observer to detect which section is in view
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.style.color = '';
                });
                
                // Add active styling to corresponding nav link
                const activeLink = document.querySelector(
                    `.nav-link[href="#${entry.target.id}"]`
                );
                if (activeLink) {
                    activeLink.style.color = 'var(--primary-color)';
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

/* ============================================
 * ANIMATION TRIGGERS
 * Adds animations when elements come into view
 * ============================================ */

function observeAnimations() {
    const animateOnScroll = document.querySelectorAll(
        '.about-content, .section-title'
    );
    
    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
        });
    }, { threshold: 0.1 });
    
    animateOnScroll.forEach(element => scrollObserver.observe(element));
}

// Call animation observer on load
document.addEventListener('DOMContentLoaded', observeAnimations);

/* ============================================
 * UTILITY FUNCTIONS
 * ============================================ */

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Handle button interactions
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Log initialization complete
console.log('✅ Portfolio website initialized successfully!');
console.log('📧 Email: princekb.ug25.me@nitp.ac.in');
console.log('🎓 College: NIT Patna | Branch: Mechanical Engineering');
