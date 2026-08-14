# Demo Limiter - Lead Generation System

## 🎯 Overview

The Demo Limiter is a lead generation feature that limits free demo access to **5 seconds** before requiring users to either:
1. **Enter their email** (free continued access)
2. **Purchase the template** (full access + source code)

This system helps convert demo visitors into leads or paying customers.

---

## ✨ How It Works

### User Experience Flow

1. **User clicks "View Live Demo"** from sales page
2. **Demo loads normally** - user can browse for 5 seconds
3. **After 5 seconds** - modal overlay appears with two options:
   - **Free Access**: Enter email to unlock demo
   - **Purchase**: View pricing and buy template
4. **User chooses option**:
   - Email option: User enters email → Demo unlocks
   - Purchase option: Redirects to sales page pricing section
5. **Access granted** - stored in browser so user doesn't see modal again

### Pages Affected

✅ **Demo Pages** (limiter enabled):
- `index.html` - Main landing page demo
- `scheduling.html` - Scheduling system demo
- `video-consultation.html` - Video consultation demo  
- `admin.html` - Admin dashboard demo

❌ **Sales Page** (limiter disabled):
- `sales-page.html` - No restrictions, free to browse

---

## 🔧 Configuration

### Adjust Timer Duration

Edit `/mnt/c/Users/harri/designProject2020/eco-squad/js/demo-limiter.js` line 9:

```javascript
const CONFIG = {
    demoTimeLimit: 5000, // Change this (in milliseconds)
    // 5000 = 5 seconds
    // 10000 = 10 seconds
    // 30000 = 30 seconds
};
```

### Change Pricing Display

The modal shows your pricing tiers. Edit `demo-limiter.js` around line 60:

```javascript
<div class="price-item">
    <span class="label">Template Only</span>
    <span class="price">$899</span>  <!-- Change amount -->
</div>
<div class="price-item featured">
    <span class="label">Professional</span>
    <span class="price">$2,499</span>  <!-- Change amount -->
    <span class="popular">Popular</span>
</div>
<div class="price-item">
    <span class="label">Enterprise</span>
    <span class="price">$4,999</span>  <!-- Change amount -->
</div>
```

### Customize Modal Text

Edit the modal messages in `demo-limiter.js`:

```javascript
<h2>Continue Viewing Demo?</h2>  <!-- Main heading -->
<p class="demo-modal-description">
    You've reached the free preview limit...  <!-- Description text -->
</p>
```

---

## 📊 Email Capture Integration

### Current Behavior (Console Only)

Currently, emails are logged to browser console (line 137 in `demo-limiter.js`):

```javascript
console.log('Demo Email Captured:', email);
```

### Production Integration Options

#### Option 1: Custom Backend API

Replace the email capture code (around line 138):

```javascript
// Send to your backend
fetch('https://api.transtechnologies.com/demo-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
        email: email, 
        timestamp: new Date().toISOString(),
        page: window.location.pathname
    })
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        localStorage.setItem(CONFIG.emailStorageKey, 'true');
        sessionStorage.setItem('demo_unlocked', 'true');
        showNotification('Thank you! Demo unlocked.', 'success');
        setTimeout(() => closeModal(), 1000);
    }
})
.catch(error => {
    console.error('Error:', error);
    showNotification('Error submitting email. Please try again.', 'error');
});
```

#### Option 2: Mailchimp Integration

```javascript
fetch('https://YOUR_DOMAIN.us1.list-manage.com/subscribe/post-json?u=YOUR_USER_ID&id=YOUR_LIST_ID', {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        EMAIL: email,
        SOURCE: 'demo_limiter'
    })
});
```

#### Option 3: Google Sheets (Simple)

Use a Google Apps Script webhook:

```javascript
fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        email: email,
        timestamp: new Date().toISOString(),
        page: window.location.pathname
    })
});
```

#### Option 4: FormSpree

```javascript
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        email: email,
        _subject: 'New Demo Email Capture',
        timestamp: new Date().toISOString()
    })
});
```

---

## 🔐 Access Control System

### Storage Keys

The system uses browser storage to track access:

1. **`cardiomobile_demo_email`** (localStorage) - Email submitted
2. **`cardiomobile_paid_access`** (localStorage) - Premium access purchased
3. **`demo_unlocked`** (sessionStorage) - Current session unlocked

### Access Levels

| Access Type | Storage | Duration | How Granted |
|-------------|---------|----------|-------------|
| **Email Access** | localStorage | Permanent | User enters email |
| **Paid Access** | localStorage | Permanent | Purchase confirmed |
| **Session Access** | sessionStorage | Current session | Temporary unlock |

### Manual Access Control (Testing)

Open browser console and use these commands:

```javascript
// Grant paid access (bypass modal)
CardioMobileDemo.grantPaidAccess();

// Reset all access (show modal again)
CardioMobileDemo.resetAccess();

// Check current access status
CardioMobileDemo.checkAccess();
// Returns: true (has access) or false (will show modal)
```

---

## 🧪 Testing the Feature

### Test Locally

1. **Open demo page**: http://localhost:8081/index.html
2. **Wait 5 seconds** - modal should appear
3. **Test email form**:
   - Try invalid email → Should show error
   - Try valid email → Should unlock demo
4. **Refresh page** - modal should NOT appear (access granted)
5. **Reset access** (console): `CardioMobileDemo.resetAccess()`
6. **Refresh page** - modal should appear again

### Test Sales Page

1. **Open sales page**: http://localhost:8081/sales-page.html
2. **Browse normally** - modal should NEVER appear
3. **Click "View Live Demo"** → Opens index.html
4. **Wait 5 seconds** - modal should appear on demo page

### Test All Demo Pages

All these pages should show the modal after 5 seconds:
- http://localhost:8081/index.html
- http://localhost:8081/scheduling.html
- http://localhost:8081/video-consultation.html
- http://localhost:8081/admin.html

---

## 📈 Analytics Integration

### Track Email Submissions

Add analytics tracking when email is captured (line 137):

```javascript
// Google Analytics
if (typeof gtag !== 'undefined') {
    gtag('event', 'demo_email_submit', {
        'event_category': 'Lead Generation',
        'event_label': 'Demo Access',
        'value': 1
    });
}

// Facebook Pixel
if (typeof fbq !== 'undefined') {
    fbq('track', 'Lead', {
        content_name: 'Demo Access',
        content_category: 'Email Capture'
    });
}
```

### Track Purchase Button Clicks

The "View Pricing & Purchase" button automatically tracks clicks (line 332):

```javascript
gtag('event', 'upgrade_click', {
    'event_category': 'Conversion',
    'event_label': 'Demo to Sales'
});
```

---

## 🎨 Customization

### Change Modal Colors

Edit the CSS in `demo-limiter.js` (starting line 238):

```css
.option-header i {
    color: #2563eb;  /* Change icon color */
}

.btn-unlock-email {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    /* Change gradient colors */
}

.btn-upgrade-now {
    background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
    /* Change button gradient */
}
```

### Add More Access Options

You can add additional tiers (e.g., phone number capture):

```javascript
// In showAccessModal() function, add new option:
<div class="access-option">
    <div class="option-header">
        <i class="fas fa-phone"></i>
        <h3>Priority Access</h3>
    </div>
    <p>Get phone consultation + demo access</p>
    <form id="phone-form">
        <input type="tel" placeholder="Your phone number">
        <button type="submit">Request Call Back</button>
    </form>
</div>
```

---

## 🚀 Deployment

### Production Checklist

Before deploying, ensure:

- [ ] Configure email capture backend integration
- [ ] Test modal appears after 5 seconds on demo pages
- [ ] Test modal does NOT appear on sales page
- [ ] Test email form validation
- [ ] Test "Purchase" button redirects correctly
- [ ] Test access persistence (refresh doesn't show modal again)
- [ ] Add analytics tracking codes
- [ ] Test on mobile devices
- [ ] Verify email storage/CRM integration

### Deploy with Script

The demo limiter is included in the deployment script:

```bash
./deploy.sh
```

Files deployed:
- `js/demo-limiter.js` - Main script
- `index.html` - Updated with script tag
- `scheduling.html` - Updated with script tag
- `video-consultation.html` - Updated with script tag
- `admin.html` - Updated with script tag
- `sales-page.html` - No script tag (not affected)

---

## 🔒 Security Considerations

### Client-Side Only

**Note**: This is a client-side system. Determined users can bypass it by:
- Clearing localStorage/sessionStorage
- Disabling JavaScript
- Using incognito/private browsing

This is acceptable because:
- The demo is just a preview (source code is for sale)
- Real barriers happen at purchase (payment gateway)
- Goal is to capture interested leads, not prevent all access

### Server-Side Enhancement (Optional)

For stronger protection, implement server-side tracking:

1. Track IP addresses and timestamps
2. Limit demo access per IP (e.g., 3 views per day)
3. Require server confirmation for email unlock
4. Rate limit email submissions

---

## 📊 Conversion Optimization Tips

### A/B Testing Ideas

1. **Timer Duration**: Test 3s vs 5s vs 10s
2. **Modal Timing**: Immediate vs scroll-based vs time-based
3. **Copy**: "Continue Viewing" vs "Unlock Full Demo" vs "Get Access"
4. **Incentives**: Add "Download brochure" option
5. **Urgency**: "Limited time preview" messaging

### Email Capture Best Practices

✅ **Do:**
- Keep form simple (email only)
- Show privacy badge ("No spam")
- Provide instant access
- Send follow-up email with more info

❌ **Don't:**
- Ask for too much info (name, phone, company)
- Make process complicated
- Delay unlock after submission
- Send spam or frequent emails

### Conversion Funnel

```
Sales Page View
    ↓
Click "View Demo" (CTR %)
    ↓
View Demo Page (5 seconds)
    ↓
Modal Appears
    ↓
┌─────────────┬─────────────┐
Email Submit  Purchase Click
(Lead %)      (Sale Intent %)
    ↓              ↓
Follow-up     Sales Page
Email         Pricing
    ↓              ↓
Nurture       Convert
Campaign      (Sale %)
```

Track each step to optimize conversions.

---

## 🆘 Troubleshooting

### Modal Not Appearing

**Check:**
1. Script loaded: View page source, verify `<script src="js/demo-limiter.js"></script>`
2. Console errors: Open DevTools (F12) → Console tab
3. Timer setting: Verify `demoTimeLimit` in demo-limiter.js
4. Page detection: Modal disabled on salespage.html (intentional)

**Fix:**
```javascript
// In browser console:
CardioMobileDemo.resetAccess();
location.reload();
```

### Modal Appears Immediately

Timer might be set too low. Edit `demo-limiter.js`:

```javascript
demoTimeLimit: 5000, // Increase this number
```

### Email Form Not Working

1. Check console for errors
2. Verify email validation regex
3. Check backend integration (if configured)
4. Test with simple console.log first

### Access Persists After Reset

Clear browser storage:

```javascript
// Browser console:
localStorage.clear();
sessionStorage.clear();
location.reload();
```

Or use incognito/private browsing mode for fresh testing.

---

## 📞 Support

For issues or questions:
- **Check console** for error messages (F12 → Console)
- **Test commands**: Use `CardioMobileDemo.*` functions
- **Review code**: Open `js/demo-limiter.js`

---

## 📝 Quick Reference

| Feature | Command/URL |
|---------|-------------|
| **Test Demo** | http://localhost:8081/index.html |
| **Test Sales** | http://localhost:8081/sales-page.html |
| **Grant Access** | `CardioMobileDemo.grantPaidAccess()` |
| **Reset Access** | `CardioMobileDemo.resetAccess()` |
| **Check Status** | `CardioMobileDemo.checkAccess()` |
| **Edit Timer** | Line 9 in `js/demo-limiter.js` |
| **Edit Pricing** | Line 60+ in `js/demo-limiter.js` |
| **Email Integration** | Line 135+ in `js/demo-limiter.js` |

---

## 🎯 Success Metrics

Track these KPIs:

1. **Modal View Rate**: % of demo visitors who see modal
2. **Email Capture Rate**: % who submit email
3. **Purchase Click Rate**: % who click "Purchase"
4. **Conversion Rate**: % who actually purchase
5. **Bounce Rate**: % who leave after seeing modal

**Target Benchmarks:**
- Email Capture: 30-50% (good)
- Purchase Clicks: 10-20% (good)
- Total Conversion: 2-5% (excellent)

---

**Version**: 1.0.0  
**Last Updated**: February 22, 2026  
**Status**: ✅ Active on all demo pages
