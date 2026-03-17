// Smooth scroll for navigation links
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optionally stop observing after animation
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
    
    // Make hero visible immediately
    const hero = document.querySelector('#hero .fade-in');
    if (hero) {
        setTimeout(() => {
            hero.classList.add('visible');
        }, 100);
    }
});

// Contact form handling (mailto)
function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link
    const subject = encodeURIComponent('Nouveau message depuis le portfolio');
    const body = encodeURIComponent(`Nom: ${name}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:contact@example.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message (optional)
    const form = e.target;
    const originalHTML = form.innerHTML;
    form.innerHTML = '<div class="text-center py-4"><p class="text-accent-green font-semibold">Message envoyé ! Vérifiez votre client email.</p></div>';
    
    // Reset form after 3 seconds
    setTimeout(() => {
        form.innerHTML = originalHTML;
        form.reset();
        // Re-attach event listener
        document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
    }, 3000);
}

document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.backgroundColor = 'rgba(10, 14, 39, 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 14, 39, 0.8)';
    }
    
    lastScroll = currentScroll;
});

// Add parallax effect to hero (optional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('#hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Mobile menu toggle (if needed in future)
// For now, navigation is simple and doesn't need a mobile menu

// Add active state to navigation links on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-accent-green');
        link.classList.add('text-gray-300');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.remove('text-gray-300');
            link.classList.add('text-accent-green');
        }
    });
});
