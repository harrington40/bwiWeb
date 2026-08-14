// ===================================
// Demo Limiter - Lead Generation System
// ===================================
// Limits demo access after 5 seconds to capture emails or convert to paid

(function() {
    'use strict';
    
    console.log('📦 Demo Limiter script loaded');
    
    // Configuration
    const CONFIG = {
        demoTimeLimit: 5000, // 5 seconds in milliseconds
        storageKey: 'cardiomobile_demo_access',
        emailStorageKey: 'cardiomobile_demo_email',
        paidStorageKey: 'cardiomobile_paid_access'
    };
    
    // Check if user has already verified (paid or email submitted)
    function hasAccess() {
        const paidAccess = localStorage.getItem(CONFIG.paidStorageKey);
        const emailAccess = localStorage.getItem(CONFIG.emailStorageKey);
        const sessionAccess = sessionStorage.getItem('demo_unlocked');
        
        return paidAccess === 'true' || emailAccess === 'true' || sessionAccess === 'true';
    }
    
    // Create and show the access modal
    function showAccessModal() {
        console.log('🎭 showAccessModal() called');
        
        // Prevent multiple modals
        if (document.getElementById('demo-access-modal')) {
            console.log('⚠️ Modal already exists, skipping');
            return;
        }
        
        console.log('✨ Creating modal element...');
        
        // Create modal HTML
        const modal = document.createElement('div');
        modal.id = 'demo-access-modal';
        modal.innerHTML = `
            <div class="demo-modal-overlay">
                <div class="demo-modal-content">
                    <div class="demo-modal-header">
                        <i class="fas fa-lock"></i>
                        <h2>Continue Viewing Demo?</h2>
                    </div>
                    
                    <p class="demo-modal-description">
                        You've reached the free preview limit. To continue exploring the CardioMobile Pro template, 
                        choose one of the options below:
                    </p>
                    
                    <div class="demo-access-options">
                        <!-- Email Option -->
                        <div class="access-option" id="email-option">
                            <div class="option-header">
                                <i class="fas fa-envelope"></i>
                                <h3>Free Access</h3>
                                <span class="badge-free">Free</span>
                            </div>
                            <p>Enter your email to continue viewing the demo</p>
                            
                            <form id="demo-email-form" class="demo-email-form">
                                <input 
                                    type="email" 
                                    id="demo-email-input" 
                                    placeholder="Enter your email address" 
                                    required
                                    autocomplete="email"
                                >
                                <button type="submit" class="btn-unlock-email">
                                    <i class="fas fa-unlock"></i> Unlock Demo
                                </button>
                            </form>
                            <small class="privacy-note">
                                <i class="fas fa-shield-alt"></i> We respect your privacy. No spam, ever.
                            </small>
                        </div>
                        
                        <div class="divider-or">
                            <span>OR</span>
                        </div>
                        
                        <!-- Paid Option -->
                        <div class="access-option access-option-premium">
                            <div class="option-header">
                                <i class="fas fa-crown"></i>
                                <h3>Purchase Template</h3>
                                <span class="badge-premium">Best Value</span>
                            </div>
                            <p>Get full access + source code + customization</p>
                            
                            <div class="pricing-preview">
                                <div class="price-item">
                                    <span class="label">Template Only</span>
                                    <span class="price">$899</span>
                                </div>
                                <div class="price-item featured">
                                    <span class="label">Professional</span>
                                    <span class="price">$2,499</span>
                                    <span class="popular">Popular</span>
                                </div>
                                <div class="price-item">
                                    <span class="label">Enterprise</span>
                                    <span class="price">$4,999</span>
                                </div>
                            </div>
                            
                            <a href="sales-page.html#pricing" class="btn-upgrade-now">
                                <i class="fas fa-shopping-cart"></i> View Pricing & Purchase
                            </a>
                        </div>
                    </div>
                    
                    <div class="demo-modal-footer">
                        <p>
                            <i class="fas fa-info-circle"></i> 
                            Over <strong>100+ healthcare providers</strong> trust CardioMobile Pro
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        console.log('✅ Modal added to DOM');
        
        // Add modal styles
        addModalStyles();
        
        // Prevent scrolling on body
        document.body.style.overflow = 'hidden';
        
        // Setup form handler
        setupEmailForm();
        
        // Animate modal in
        setTimeout(() => {
            modal.querySelector('.demo-modal-overlay').style.opacity = '1';
            modal.querySelector('.demo-modal-content').style.transform = 'translateY(0)';
        }, 10);
    }
    
    // Setup email form submission
    function setupEmailForm() {
        const form = document.getElementById('demo-email-form');
        const emailInput = document.getElementById('demo-email-input');
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            // Validate email
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                emailInput.focus();
                return;
            }
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Unlocking...';
            submitBtn.disabled = true;
            
            // Simulate sending email to backend
            setTimeout(() => {
                console.log('💾 Storing access credentials...');
                
                // Store email access
                localStorage.setItem(CONFIG.emailStorageKey, 'true');
                sessionStorage.setItem('demo_unlocked', 'true');
                
                console.log('✅ Access stored in localStorage and sessionStorage');
                
                // Log email (in production, send to your backend/CRM)
                console.log('📧 Demo Email Captured:', email);
                console.log('📊 Email would be sent to backend in production');
                
                // You can send to your backend here:
                // fetch('/api/demo-email', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({ email: email, timestamp: new Date().toISOString() })
                // });
                
                // Show success and close modal
                console.log('🎉 Showing success notification...');
                showNotification('Thank you! Demo unlocked. Enjoy exploring!', 'success');
                
                console.log('⏱️ Closing modal in 1 second...');
                setTimeout(() => {
                    console.log('🚪 Closing modal now...');
                    closeModal();
                    console.log('✨ Demo fully unlocked! You can now browse freely.');
                }, 1000);
            }, 1000);
        });
    }
    
    // Close modal
    function closeModal() {
        console.log('🔒 closeModal() called');
        const modal = document.getElementById('demo-access-modal');
        if (modal) {
            console.log('✅ Modal element found, starting close animation...');
            const overlay = modal.querySelector('.demo-modal-overlay');
            overlay.style.opacity = '0';
            modal.querySelector('.demo-modal-content').style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                console.log('🗑️ Removing modal from DOM...');
                modal.remove();
                document.body.style.overflow = '';
                console.log('✅ Modal closed and removed successfully');
            }, 300);
        } else {
            console.warn('⚠️ Modal element not found');
        }
    }
    
    // Email validation
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    // Show notification
    function showNotification(message, type = 'info') {
        console.log(`📢 Notification (${type}):`, message);
        
        const existingNotif = document.querySelector('.demo-notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `demo-notification demo-notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
            z-index: 100000;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
    
    // Add modal styles
    function addModalStyles() {
        if (document.getElementById('demo-limiter-styles')) {
            return;
        }
        
        const style = document.createElement('style');
        style.id = 'demo-limiter-styles';
        style.textContent = `
            .demo-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(15, 23, 42, 0.95);
                backdrop-filter: blur(10px);
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .demo-modal-content {
                background: white;
                border-radius: 24px;
                padding: 3rem;
                max-width: 900px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
                transform: translateY(50px);
                transition: transform 0.3s ease;
            }
            
            .demo-modal-header {
                text-align: center;
                margin-bottom: 1.5rem;
            }
            
            .demo-modal-header i {
                font-size: 4rem;
                color: #2563eb;
                margin-bottom: 1rem;
                display: block;
            }
            
            .demo-modal-header h2 {
                font-size: 2.25rem;
                color: #0f172a;
                margin: 0;
                font-weight: 700;
            }
            
            .demo-modal-description {
                text-align: center;
                color: #64748b;
                font-size: 1.125rem;
                margin-bottom: 3rem;
                line-height: 1.6;
            }
            
            .demo-access-options {
                display: grid;
                grid-template-columns: 1fr auto 1fr;
                gap: 2rem;
                margin-bottom: 2rem;
                align-items: center;
            }
            
            .access-option {
                background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
                padding: 2rem;
                border-radius: 16px;
                border: 2px solid #e2e8f0;
                transition: all 0.3s ease;
            }
            
            .access-option:hover {
                border-color: #2563eb;
                transform: translateY(-5px);
                box-shadow: 0 8px 25px rgba(37, 99, 235, 0.15);
            }
            
            .access-option-premium {
                background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
                border-color: #2563eb;
            }
            
            .option-header {
                text-align: center;
                margin-bottom: 1rem;
                position: relative;
            }
            
            .option-header i {
                font-size: 2.5rem;
                color: #2563eb;
                margin-bottom: 0.75rem;
                display: block;
            }
            
            .option-header h3 {
                font-size: 1.5rem;
                color: #0f172a;
                margin: 0 0 0.5rem 0;
                font-weight: 600;
            }
            
            .badge-free,
            .badge-premium {
                display: inline-block;
                padding: 0.25rem 0.75rem;
                border-radius: 50px;
                font-size: 0.75rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.05em;
            }
            
            .badge-free {
                background: #10b981;
                color: white;
            }
            
            .badge-premium {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
                box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
            }
            
            .access-option > p {
                text-align: center;
                color: #64748b;
                margin-bottom: 1.5rem;
            }
            
            .divider-or {
                text-align: center;
                position: relative;
                color: #94a3b8;
                font-weight: 700;
                font-size: 1.125rem;
            }
            
            .divider-or::before,
            .divider-or::after {
                content: '';
                position: absolute;
                top: 50%;
                width: 2px;
                height: 60px;
                background: linear-gradient(180deg, transparent, #cbd5e1, transparent);
                transform: translateY(-50%);
            }
            
            .divider-or::before {
                left: 50%;
                transform: translate(-50%, -50%);
            }
            
            /* Email Form */
            .demo-email-form {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
            }
            
            .demo-email-form input {
                width: 100%;
                padding: 1rem 1.25rem;
                border: 2px solid #cbd5e1;
                border-radius: 12px;
                font-size: 1rem;
                font-family: inherit;
                transition: all 0.3s ease;
            }
            
            .demo-email-form input:focus {
                outline: none;
                border-color: #2563eb;
                box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
            }
            
            .btn-unlock-email {
                width: 100%;
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
                padding: 1rem 2rem;
                border: none;
                border-radius: 12px;
                font-size: 1.125rem;
                font-weight: 600;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
            }
            
            .btn-unlock-email:hover:not(:disabled) {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
            }
            
            .btn-unlock-email:disabled {
                opacity: 0.7;
                cursor: not-allowed;
            }
            
            .privacy-note {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                color: #64748b;
                font-size: 0.875rem;
                text-align: center;
                justify-content: center;
                margin-top: 0.5rem;
            }
            
            /* Pricing Preview */
            .pricing-preview {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                margin-bottom: 1.5rem;
            }
            
            .price-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.75rem 1rem;
                background: rgba(255, 255, 255, 0.7);
                border-radius: 8px;
                border: 1px solid #e2e8f0;
                position: relative;
            }
            
            .price-item.featured {
                background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
                border-color: #2563eb;
                border-width: 2px;
            }
            
            .price-item .label {
                color: #0f172a;
                font-weight: 500;
            }
            
            .price-item .price {
                color: #2563eb;
                font-weight: 700;
                font-size: 1.25rem;
            }
            
            .price-item .popular {
                position: absolute;
                top: -8px;
                right: 10px;
                background: #f59e0b;
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 50px;
                font-size: 0.7rem;
                font-weight: 600;
                text-transform: uppercase;
            }
            
            .btn-upgrade-now {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                width: 100%;
                background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
                color: white;
                padding: 1rem 2rem;
                border-radius: 12px;
                text-decoration: none;
                font-weight: 600;
                font-size: 1.125rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
            }
            
            .btn-upgrade-now:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
            }
            
            .demo-modal-footer {
                text-align: center;
                margin-top: 2rem;
                padding-top: 2rem;
                border-top: 2px solid #e2e8f0;
                color: #64748b;
            }
            
            .demo-modal-footer strong {
                color: #2563eb;
            }
            
            /* Animations */
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            /* Responsive */
            @media (max-width: 768px) {
                .demo-modal-content {
                    padding: 2rem 1.5rem;
                }
                
                .demo-access-options {
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                
                .divider-or {
                    display: none;
                }
                
                .demo-modal-header h2 {
                    font-size: 1.75rem;
                }
                
                .demo-modal-description {
                    font-size: 1rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    // Initialize demo limiter
    function init() {
        console.log('🚀 Demo Limiter: Initializing...');
        console.log('📍 Current page:', window.location.pathname);
        
        // Only run on demo pages (not on sales page)
        const isSalesPage = window.location.pathname.includes('sales-page.html');
        if (isSalesPage) {
            console.log('❌ Sales page detected - limiter disabled');
            return;
        }
        
        // Check if user already has access
        const access = hasAccess();
        console.log('🔐 Access check:', access);
        
        if (access) {
            console.log('✅ Demo access granted - user has existing access');
            return;
        }
        
        // Start timer
        console.log('⏰ Demo timer started: 5 seconds until access modal');
        console.log('⏱️ Timer will trigger at:', new Date(Date.now() + CONFIG.demoTimeLimit).toLocaleTimeString());
        
        setTimeout(() => {
            console.log('⏰ Timer expired! Checking access...');
            // Check again in case user got access during the wait
            if (!hasAccess()) {
                console.log('🔓 Showing access modal...');
                showAccessModal();
            } else {
                console.log('✅ Access granted during wait period');
            }
        }, CONFIG.demoTimeLimit);
    }
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    console.log('🎯 Demo Limiter: Event listeners set up');
    
    // Expose method to grant paid access (for testing or payment confirmation)
    window.CardioMobileDemo = {
        grantPaidAccess: function() {
            localStorage.setItem(CONFIG.paidStorageKey, 'true');
            sessionStorage.setItem('demo_unlocked', 'true');
            closeModal();
            showNotification('Premium access activated! Thank you for your purchase.', 'success');
        },
        resetAccess: function() {
            localStorage.removeItem(CONFIG.emailStorageKey);
            localStorage.removeItem(CONFIG.paidStorageKey);
            sessionStorage.removeItem('demo_unlocked');
            console.log('Demo access reset');
        },
        checkAccess: function() {
            return hasAccess();
        }
    };
    
})();
