// ===================================
// Echo Squad - Modern Website JavaScript
// with AI Integration (DeepSeek & ChatGPT)
// ===================================

// Configuration
// ⚠️ SECURITY WARNING: API keys are visible in frontend code
// For production, implement a backend API proxy to secure these keys
const CONFIG = {
    OPENAI_API_KEY: 'REDACTED_OPENAI_KEY',
    DEEPSEEK_API_KEY: 'REDACTED_DEEPSEEK_KEY',
    OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
    DEEPSEEK_API_URL: 'https://api.deepseek.com/v1/chat/completions'
};

// ===================================
// Navigation Functionality
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/hide scroll to top button
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });

    // Scroll to top button
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initialize all features
    initFAQs();
    initContactForm();
    initScrollAnimations();
});

// ===================================
// FAQ Accordion
// ===================================
function initFAQs() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQs
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked FAQ if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ===================================
// Contact Form Handling
// ===================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Simulate form submission (replace with actual API call)
            await simulateFormSubmission(formData);
            
            // Show success message
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.';
            
            // Reset form
            contactForm.reset();
            
            // Use AI to generate a personalized thank you (optional)
            setTimeout(() => {
                generateAIThankYou(formData.name);
            }, 1000);
            
        } catch (error) {
            // Show error message
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Oops! Something went wrong. Please try again or contact us directly.';
        } finally {
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.className = 'form-message';
                formMessage.textContent = '';
            }, 5000);
        }
    });
}

// Simulate form submission (replace with actual API)
function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        console.log('Form submitted:', data);
        setTimeout(resolve, 2000);
    });
}

// ===================================
// AI Assistant Modal
// ===================================
function openAIAssistant() {
    const modal = document.getElementById('aiAssistantModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAIAssistant() {
    const modal = document.getElementById('aiAssistantModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('aiAssistantModal');
    if (e.target === modal) {
        closeAIAssistant();
    }
});

// ===================================
// AI Chat Functionality
// ===================================
let chatHistory = [];

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessageToChat('user', message);
    chatInput.value = '';
    
    // Show loading indicator
    const loadingId = addMessageToChat('bot', '<span class="loading"></span> Thinking...');
    
    try {
        // Get AI response
        const response = await getAIResponse(message);
        
        // Remove loading indicator
        removeMessageFromChat(loadingId);
        
        // Add AI response to chat
        addMessageToChat('bot', response);
        
    } catch (error) {
        console.error('AI Error:', error);
        removeMessageFromChat(loadingId);
        addMessageToChat('bot', 'I apologize, but I\'m having trouble connecting right now. Please try again or contact us directly.');
    }
}

function addMessageToChat(sender, content) {
    const chatMessages = document.getElementById('chatMessages');
    const messageId = 'msg-' + Date.now();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.id = messageId;
    messageDiv.innerHTML = `
        <i class="fas ${sender === 'bot' ? 'fa-robot' : 'fa-user'}"></i>
        <div class="message-content">
            <p>${content}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return messageId;
}

function removeMessageFromChat(messageId) {
    const message = document.getElementById(messageId);
    if (message) {
        message.remove();
    }
}

// ===================================
// AI Integration Functions
// ===================================

// Get AI response using DeepSeek for reasoning and OpenAI for conversation
async function getAIResponse(userMessage) {
    // Add to chat history
    chatHistory.push({
        role: 'user',
        content: userMessage
    });
    
    // System prompt for the AI
    const systemPrompt = `You are a helpful AI assistant for CardioMobile Pro, a premier mobile echocardiogram service. 
    
    Key information about CardioMobile Pro:
    - Mobile cardiovascular imaging services
    - Led by certified sonographers with extensive experience
    - Services: Advanced assessments, diagnostic evaluations, cardiac clearance, self-pay options
    - Results delivered within 1-2 business days
    - Interpreted by Board-Certified Cardiologists
    - Serving the local area and surrounding regions
    
    Answer questions about:
    - Echocardiogram procedures and what to expect
    - Service offerings and pricing
    - Scheduling and availability
    - Insurance and self-pay options
    - Credentials and expertise
    - Mobile service benefits
    
    Be friendly, professional, and informative. If you don't know something specific, suggest contacting us directly.`;
    
    try {
        // Try DeepSeek API first (for advanced reasoning)
        if (CONFIG.DEEPSEEK_API_KEY) {
            return await callDeepSeekAPI(systemPrompt, userMessage);
        }
        
        // Fall back to OpenAI if DeepSeek is not configured
        if (CONFIG.OPENAI_API_KEY) {
            return await callOpenAIAPI(systemPrompt, userMessage);
        }
        
        // If no API keys configured, use mock response
        return getMockAIResponse(userMessage);
        
    } catch (error) {
        console.error('AI API Error:', error);
        throw error;
    }
}

// Call DeepSeek API
async function callDeepSeekAPI(systemPrompt, userMessage) {
    const response = await fetch(CONFIG.DEEPSEEK_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${CONFIG.DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: systemPrompt },
                ...chatHistory
            ],
            temperature: 0.7,
            max_tokens: 500
        })
    });
    
    if (!response.ok) {
        throw new Error('DeepSeek API error');
    }
    
    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    chatHistory.push({
        role: 'assistant',
        content: aiResponse
    });
    
    return aiResponse;
}

// Call OpenAI API
async function callOpenAIAPI(systemPrompt, userMessage) {
    const response = await fetch(CONFIG.OPENAI_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${CONFIG.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                ...chatHistory
            ],
            temperature: 0.7,
            max_tokens: 500
        })
    });
    
    if (!response.ok) {
        throw new Error('OpenAI API error');
    }
    
    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    chatHistory.push({
        role: 'assistant',
        content: aiResponse
    });
    
    return aiResponse;
}

// Mock AI response when APIs are not configured
function getMockAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Simple keyword-based responses
    if (message.includes('price') || message.includes('cost') || message.includes('afford')) {
        return 'We offer affordable self-pay options for echocardiograms. We also work with most major insurance providers. For specific pricing information, please contact us directly through our contact form or phone. Our team will be happy to discuss pricing options that work for you.';
    }
    
    if (message.includes('appointment') || message.includes('schedule') || message.includes('booking')) {
        return 'To schedule an appointment, you can fill out our contact form on this website, or call us directly. We offer flexible scheduling Monday through Friday, 8:00 AM - 5:00 PM, with weekend appointments also available. Our mobile service comes directly to your location.';
    }
    
    if (message.includes('echocardiogram') || message.includes('procedure') || message.includes('test')) {
        return 'An echocardiogram is a non-invasive ultrasound test that creates images of your heart. The procedure typically takes 30-60 minutes. No special preparation is needed - you can eat and drink normally beforehand. Wear comfortable clothing that allows easy access to your chest area. Your results will be interpreted by a Board-Certified Cardiologist and delivered to your provider within 1-2 business days.';
    }
    
    if (message.includes('mobile') || message.includes('come to') || message.includes('location')) {
        return 'Yes! We specialize in mobile cardiovascular imaging. We bring the expertise and technology of a cardiac center directly to your location. This reduces travel time, wait times, and provides maximum convenience. Our mobile service offers the same quality imaging you would receive at a cardiac center.';
    }
    
    if (message.includes('insurance')) {
        return 'We work with most major insurance providers. We also offer affordable self-pay options if you prefer or don\'t have insurance coverage. Please contact us to discuss your specific insurance situation, and our team will help verify your coverage and explain your options.';
    }
    
    if (message.includes('result') || message.includes('report')) {
        return 'Your echocardiogram results are interpreted by a Board-Certified Cardiologist and delivered to your ordering provider within 1-2 business days. This ensures you receive expert analysis and can discuss the findings with your doctor promptly.';
    }
    
    if (message.includes('joya') || message.includes('jenkins') || message.includes('experience') || message.includes('qualified')) {
        return 'Our team is led by certified sonographers with extensive education and experience in cardiac imaging. For specific information about our qualifications and credentials, please contact us directly or visit our About section.';
    }
    
    // Default response
    return 'That\'s a great question! We provide premier mobile echocardiogram services. We offer advanced assessments, diagnostic evaluations, and convenient mobile imaging with results delivered in 1-2 business days. For specific information about your question, I recommend using our contact form or calling us directly. Our team will be happy to provide detailed answers tailored to your needs.';
}

// Generate personalized thank you message using AI
async function generateAIThankYou(name) {
    const formMessage = document.getElementById('formMessage');
    
    try {
        const thankYouMessage = await getAIResponse(`Generate a warm, brief thank you message for ${name} who just submitted a contact form to our mobile echocardiogram service.`);
        
        if (thankYouMessage && formMessage.classList.contains('success')) {
            formMessage.textContent = thankYouMessage;
        }
    } catch (error) {
        // Keep default thank you message if AI fails
        console.log('AI thank you generation failed, using default message');
    }
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .benefit-item, .faq-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===================================
// Utility Functions
// ===================================

// Format phone number
function formatPhoneNumber(input) {
    const cleaned = input.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return input;
}

// Validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Debounce function for performance
function debounce(func, wait) {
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

// ===================================
// Performance Optimization
// ===================================

// Lazy load images (if you add images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// Export functions for global access
// ===================================
window.openAIAssistant = openAIAssistant;
window.closeAIAssistant = closeAIAssistant;
window.sendChatMessage = sendChatMessage;
window.handleChatKeyPress = handleChatKeyPress;

// ===================================
// Enhanced Features
// ===================================

// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Initialize counters when they come into view
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.closest('.stat-item').dataset.count);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// Testimonial Slider
let currentTestimonialIndex = 0;

function showTestimonial(index) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
    
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));
    
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add('active');
        }
    }
}

function changeTestimonial(direction) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    currentTestimonialIndex += direction;
    
    if (currentTestimonialIndex >= testimonialCards.length) {
        currentTestimonialIndex = 0;
    } else if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = testimonialCards.length - 1;
    }
    
    showTestimonial(currentTestimonialIndex);
}

function currentTestimonial(index) {
    currentTestimonialIndex = index;
    showTestimonial(currentTestimonialIndex);
}

// Auto-play testimonials
function initTestimonialAutoplay() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length > 0) {
        setInterval(() => {
            changeTestimonial(1);
        }, 5000);
    }
}

// Initialize enhanced features
function initEnhancedFeatures() {
    // Initialize counters
    if (document.querySelector('.counter')) {
        initCounters();
    }
    
    // Initialize testimonial slider
    initTestimonialAutoplay();
    
    // Add parallax effect to hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Call enhanced features after DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEnhancedFeatures);
} else {
    initEnhancedFeatures();
}

// Export testimonial functions
window.changeTestimonial = changeTestimonial;
window.currentTestimonial = currentTestimonial;

// Log initialization
console.log('CardioMobile Pro Website Initialized');
console.log('AI Features:', CONFIG.OPENAI_API_KEY ? 'OpenAI Enabled' : 'Mock Mode', CONFIG.DEEPSEEK_API_KEY ? '| DeepSeek Enabled' : '');
console.log('Enhanced features loaded successfully');
