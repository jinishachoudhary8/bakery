// Sticky Navigation and Scroll Effects
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const cartCount = document.querySelector('.cart-count');
const orderForm = document.getElementById('orderForm');

// Handle Scroll for Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.add('scrolled'); // keep it solid if not at top, but actually let's just add/remove
        if(window.scrollY <= 50) {
            navbar.classList.remove('scrolled');
        }
    }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle icon between bars and times
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.scroll-reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Add to Cart Functionality (Visual Only)
let currentCartCount = 0;
const addToCartBtns = document.querySelectorAll('.product-overlay .btn');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        currentCartCount++;
        
        // Simple animation
        cartCount.style.transform = 'scale(1.5)';
        cartCount.textContent = currentCartCount;
        
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 300);
        
        // Button feedback
        const originalText = btn.textContent;
        btn.textContent = 'Added!';
        btn.style.backgroundColor = 'var(--clr-sage)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    });
});

// Form Submission (Visual Only)
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        
        submitBtn.textContent = 'Sending...';
        
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.backgroundColor = 'var(--clr-sage)';
            orderForm.reset();
            
            setTimeout(() => {
                submitBtn.textContent = 'Send Message';
                submitBtn.style.backgroundColor = '';
            }, 3000);
        }, 1500);
    });
}

// Initial check for navbar background
if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
}
