// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

// Close mobile menu when clicking on link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
    });
});

// Smooth Scroll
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

// Active Navigation on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            navLink?.classList.add('active');
        }
    });
});

// Fetch Gold Prices
async function fetchGoldPrices() {
    try {
        // Mock data - replace with real API
        const basePrice24K = 4850;
        const fluctuation = (Math.random() - 0.5) * 100;
        
        const price24K = basePrice24K + fluctuation;
        const price21K = price24K * (21/24);
        const price18K = price24K * (18/24);

        animateNumber('gold24', price24K.toFixed(2));
        animateNumber('gold21', price21K.toFixed(2));
        animateNumber('gold18', price18K.toFixed(2));

        updateLastUpdate();
    } catch (error) {
        console.error('Error fetching gold prices:', error);
    }
}

// Fetch Currency Rates
async function fetchCurrencyRates() {
    try {
        // Mock data - replace with real API
        const rates = {
            USD: 49.50 + (Math.random() - 0.5) * 2,
            EUR: 53.20 + (Math.random() - 0.5) * 2,
            GBP: 62.40 + (Math.random() - 0.5) * 2,
            SAR: 13.20 + (Math.random() - 0.5) * 0.5
        };

        animateNumber('usd-rate', rates.USD.toFixed(2) + ' جنيه');
        animateNumber('eur-rate', rates.EUR.toFixed(2) + ' جنيه');
        animateNumber('gbp-rate', rates.GBP.toFixed(2) + ' جنيه');
        animateNumber('sar-rate', rates.SAR.toFixed(2) + ' جنيه');
    } catch (error) {
        console.error('Error fetching currency rates:', error);
    }
}

// Animate Numbers
function animateNumber(elementId, value) {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.style.transform = 'scale(1.1)';
    element.innerHTML = `<span>${value}</span>`;
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Update Last Update Time
function updateLastUpdate() {
    const now = new Date();
    const timeString = now.toLocaleString('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
        day: 'numeric',
        month: 'long',
        hour12: true
    });
    
    const updateElement = document.getElementById('lastUpdate');
    if (updateElement) {
        updateElement.textContent = `آخر تحديث: ${timeString}`;
    }
}

// Product Filter
const filterButtons = document.querySelectorAll('.filter-chip');
const productItems = document.querySelectorAll('.product-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active from all
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active to clicked
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        productItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Product Details Modal
function showProductDetails(productName) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (modal && modalTitle) {
        modalTitle.textContent = productName;
        modal.classList.add('active');
    }
}

// Close Modal
const modalClose = document.querySelector('.modal-close');
const modal = document.getElementById('productModal');

modalClose?.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const message = formData.get('message');

    // WhatsApp integration
    const whatsappMessage = `مرحباً، أنا ${name}%0aرقم الهاتف: ${phone}%0a${email ? `البريد: ${email}%0a` : ''}الرسالة: ${message}`;
    const whatsappURL = `https://wa.me/201000000000?text=${whatsappMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Reset form
    contactForm.reset();

    // Show success notification
    showNotification('تم إرسال رسالتك بنجاح! 🎉');
});

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #00ff88, #00cc6a);
        color: #0A0E27;
        padding: 20px 40px;
        border-radius: 50px;
        font-weight: 700;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 255, 136, 0.4);
        animation: slideDown 0.5s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.price-card, .currency-card, .product-item, .feature-box, .gallery-item, .info-card'
    );
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        observer.observe(element);
    });
});

// Parallax Effect on Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / 600;
    }
});

// Cursor Glow Effect
const createCursorGlow = () => {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.8), transparent);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX - 10 + 'px';
        glow.style.top = e.clientY - 10 + 'px';
    });

    // Hide on touch devices
    if ('ontouchstart' in window) {
        glow.style.display = 'none';
    }
};

// Initialize
window.addEventListener('load', () => {
    fetchGoldPrices();
    fetchCurrencyRates();
    createCursorGlow();

    // Update prices every 5 minutes
    setInterval(() => {
        fetchGoldPrices();
        fetchCurrencyRates();
    }, 300000);

    // Page fade in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '10px 30px';
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
    } else {
        navbar.style.padding = '15px 30px';
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add ripple effect to buttons
document.querySelectorAll('.btn, .filter-chip, .btn-icon').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Floating animation for cards
const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach((card, index) => {
    setInterval(() => {
        card.style.transform = `translateY(${Math.sin(Date.now() / 1000 + index) * 10}px)`;
    }, 50);
});

// Stats counter animation
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Log welcome message
console.log('%c🌟 عملة ذهب 🌟', 'font-size: 30px; font-weight: bold; background: linear-gradient(135deg, #FFD700, #FFA500); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
console.log('%cموقع عصري ومبتكر لمحل المجوهرات الفاخرة', 'font-size: 14px; color: #FFD700;');
