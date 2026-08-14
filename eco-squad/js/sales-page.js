// ===================================
// Sales Page JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Smooth Scrolling ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.sales-nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Sticky Navigation ==========
    const nav = document.querySelector('.sales-nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 4px 20px rgba(37, 99, 235, 0.12)';
        } else {
            nav.style.boxShadow = '0 2px 8px rgba(37, 99, 235, 0.08)';
        }
        
        lastScroll = currentScroll;
    });

    // ========== Form Validation & Submission ==========
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                company: document.getElementById('company').value.trim(),
                plan: document.getElementById('plan').value,
                message: document.getElementById('message').value.trim()
            };
            
            // Validation
            if (!validateForm(formData)) {
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // In real implementation, this would send to a server
                console.log('Form submitted:', formData);
                
                // Show success message
                showNotification('Thank you! We\'ll contact you within 24 hours.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // ========== Form Validation ==========
    function validateForm(data) {
        // Name validation
        if (data.name.length < 2) {
            showNotification('Please enter your full name', 'error');
            document.getElementById('name').focus();
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address', 'error');
            document.getElementById('email').focus();
            return false;
        }
        
        // Phone validation (optional but if provided, must be valid)
        if (data.phone && data.phone.length > 0) {
            const phoneRegex = /^[\d\s\-\(\)\+]+$/;
            if (!phoneRegex.test(data.phone) || data.phone.replace(/\D/g, '').length < 10) {
                showNotification('Please enter a valid phone number', 'error');
                document.getElementById('phone').focus();
                return false;
            }
        }
        
        // Message validation
        if (data.message.length < 10) {
            showNotification('Please provide more details about your needs (at least 10 characters)', 'error');
            document.getElementById('message').focus();
            return false;
        }
        
        return true;
    }
    
    // ========== Notification System ==========
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotif = document.querySelector('.notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // ========== Pricing Plan Selection ==========
    const pricingButtons = document.querySelectorAll('.btn-pricing');
    
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the plan name from the card
            const card = this.closest('.pricing-card');
            const planName = card.querySelector('h3').textContent;
            
            // Scroll to contact form
            const contactSection = document.querySelector('.contact-sales');
            const navHeight = document.querySelector('.sales-nav').offsetHeight;
            const targetPosition = contactSection.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Pre-select plan in form
            setTimeout(() => {
                const planSelect = document.getElementById('plan');
                if (planSelect) {
                    planSelect.value = planName.toLowerCase().replace(' ', '-');
                    planSelect.style.border = '2px solid #2563eb';
                    setTimeout(() => {
                        planSelect.style.border = '';
                    }, 1500);
                }
            }, 800);
        });
    });
    
    // ========== Scroll Animations ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.feature-card-sales, .pricing-card, .service-item, .why-item');
    animatedElements.forEach((el, index) => {
        // Set initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        // Observe
        observer.observe(el);
    });
    
    // ========== Counter Animation ==========
    function animateCounter(element, target, suffix = '') {
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }
    
    // Animate counters when visible
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const target = parseInt(entry.target.getAttribute('data-target'));
                const suffix = entry.target.getAttribute('data-suffix') || '';
                animateCounter(entry.target, target, suffix);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-number, .stat-number-large').forEach(stat => {
        statObserver.observe(stat);
    });
    
    // ========== Phone Number Formatting ==========
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) value = value.slice(0, 10);
            
            if (value.length >= 6) {
                value = `(${value.slice(0,3)}) ${value.slice(3,6)}-${value.slice(6)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0,3)}) ${value.slice(3)}`;
            }
            
            e.target.value = value;
        });
    }
    
    // ========== Plan Highlights ==========
    const planCards = document.querySelectorAll('.pricing-card');
    
    planCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = '#2563eb';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = 'transparent';
            }
        });
    });
    
    // ========== Add CSS Animations ==========
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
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
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // ========== Initialize stat counters data attributes ==========
    document.querySelectorAll('.stat-number').forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/\d+/);
        if (match) {
            const number = parseInt(match[0]);
            const suffix = text.replace(/\d+/, '').trim();
            stat.setAttribute('data-target', number);
            if (suffix) stat.setAttribute('data-suffix', suffix);
            stat.textContent = '0' + suffix;
        }
    });
    
    document.querySelectorAll('.stat-number-large').forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/\d+/);
        if (match) {
            const number = parseInt(match[0]);
            const suffix = text.replace(/\d+/, '').trim();
            stat.setAttribute('data-target', number);
            if (suffix) stat.setAttribute('data-suffix', suffix);
            stat.textContent = '0' + suffix;
        }
    });
    
    // ========== CTA Tracking ==========
    const ctaButtons = document.querySelectorAll('.btn-primary-large, .btn-pricing, .demo-link-btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            console.log('CTA Clicked:', buttonText);
            
            // Track conversion (in real implementation, send to analytics)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'event_category': 'Sales',
                    'event_label': buttonText
                });
            }
        });
    });
    
    // ========== Lazy Load Demo Preview ==========
    const demoLinkContainer = document.querySelector('.demo-link-container');
    if (demoLinkContainer) {
        const demoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
            });
        }, { threshold: 0.2 });
        
        demoObserver.observe(demoLinkContainer);
    }
    
    // ========== Console Welcome Message ==========
    console.log('%c🚀 CardioMobile Pro Sales Page', 'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%cInterested in the source code? Contact us for customization options!', 'font-size: 12px; color: #64748b;');
});

// ========== Utility Functions ==========

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
}

// Scroll to element
function scrollToElement(selector, offset = 80) {
    const element = document.querySelector(selector);
    if (element) {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}
