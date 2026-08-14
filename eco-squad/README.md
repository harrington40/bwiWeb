# CardioMobile Pro - Website Template

A modern, professional website template designed for Mobile Echocardiogram and Sonography Services. Features cutting-edge design with AI-powered chat assistance, online scheduling, and video consultation capabilities.

## 🎯 Features

- **Modern, Responsive Design**: Beautiful UI that works on all devices
- **Eye-Catching Animations**: Smooth transitions and interactive elements
- **AI-Powered Chat Assistant**: Integrated with DeepSeek and OpenAI for intelligent customer support
- **📅 Online Scheduling**: Full-featured appointment booking system with calendar
- **🎥 Video Consultation**: WebRTC-based video calls with screen sharing
- **Real-time Chat**: In-call messaging system
- **Mobile-First Approach**: Optimized for mobile and desktop experiences
- **Interactive FAQ Section**: Accordion-style FAQs for easy navigation
- **Contact Form**: Easy-to-use contact form with validation
- **Smooth Scrolling**: Seamless navigation between sections
- **Performance Optimized**: Fast loading and smooth animations

## 🚀 Quick Start

### Option 1: Simple HTTP Server

```bash
# Install http-server globally (if not already installed)
npm install -g http-server

# Navigate to project directory
cd /mnt/c/Users/harri/designProject2020/eco-squad

# Start the server
npm start
# or
http-server -p 8080 -o
```

### Option 2: Live Server (with auto-reload)

```bash
# Install live-server globally
npm install -g live-server

# Start the development server
npm run dev
# or
live-server --port=8080
```

### Option 3: Python HTTP Server (no installation needed)

```bash
# Python 3
cd /mnt/c/Users/harri/designProject2020/eco-squad
python3 -m http.server 8080

# Then open: http://localhost:8080
```

## 🔑 Setting Up AI Features

### Step 1: Get API Keys

1. **OpenAI API Key**
   - Visit https://platform.openai.com/api-keys
   - Create an account or sign in
   - Generate a new API key
   - Copy the key (starts with `sk-`)

2. **DeepSeek API Key**
   - Visit https://platform.deepseek.com
   - Create an account or sign in
   - Generate a new API key
   - Copy the key

### Step 2: Configure API Keys

**Option A: Update .env file**
```bash
# Edit the .env file
nano .env

# Add your keys:
OPENAI_API_KEY=sk-your-actual-openai-key-here
DEEPSEEK_API_KEY=your-actual-deepseek-key-here
```

**Option B: Direct JavaScript Configuration**

Edit `js/main.js` and update the CONFIG object:

```javascript
const CONFIG = {
    OPENAI_API_KEY: 'sk-your-actual-key-here',
    DEEPSEEK_API_KEY: 'your-actual-deepseek-key-here',
    // ... rest of config
};
```

⚠️ **Note**: For production, use environment variables or a backend API to keep keys secure. Never commit API keys to version control.

### Step 3: Test AI Features

1. Open the website
2. Click on "AI Helper" button or "Ask AI Assistant"
3. Type a question about your services
4. The AI will respond with helpful information

## 📁 Project Structure

```
eco-squad/
├── index.html              # Main homepage
├── scheduling.html         # Appointment scheduling page
├── video-consultation.html # Video consultation page
├── css/
│   ├── styles.css          # Main styles with animations
│   ├── scheduling.css      # Scheduling page styles
│   └── video-consultation.css # Video consultation styles
├── js/
│   ├── main.js             # Main JavaScript with AI integration
│   ├── config.js           # Configuration loader
│   ├── scheduling.js       # Scheduling functionality
│   ├── webrtc.js           # WebRTC manager for video calls
│   └── video-consultation.js # Video consultation logic
├── .env                    # API keys (don't commit to git)
├── .gitignore              # Git ignore file
├── package.json            # Project configuration
└── README.md               # This file
```

## 🎨 Design Features

### Color Scheme
- Primary: #ff4757 (Red/Pink)
- Secondary: #5352ed (Blue)
- Accent: #ffa502 (Orange)
- Neutral: #2f3542 (Dark) / #f1f2f6 (Light)

### Typography
- Headings: Poppins (Bold, 700-800)
- Body: Poppins (Regular, 400-600)
- Modern, clean, and professional

### Animations
- Heartbeat animation for heart icons
- Floating cards in hero section
- Smooth scroll animations
- Fade-in effects on scroll
- Interactive hover effects

## 🤖 AI Integration Details

### DeepSeek API
- Used for advanced reasoning and complex queries
- Provides detailed, thoughtful responses
- Falls back to OpenAI if unavailable

### OpenAI ChatGPT API
- Used for conversational responses
- Natural language understanding
- Context-aware conversations

### Mock Mode
- If no API keys are configured, the site works with preset responses
- Keyword-based intelligent responses
- Fully functional without AI APIs

## � Scheduling System

The appointment scheduling system includes:

### Features
- **Interactive Calendar**: Month/year navigation with available dates
- **Time Slot Selection**: Visual time slot picker with availability status
- **Service Selection**: Choose between mobile echo, video consult, or follow-up
- **Patient Information Form**: Comprehensive booking form with validation
- **Insurance Integration**: Support for major insurance providers and self-pay
- **Appointment Summary**: Real-time preview of selected appointment
- **Confirmation System**: Email confirmation with calendar export (.ics file)
- **Add to Calendar**: One-click calendar integration

## 🎥 Video Consultation

### WebRTC Video Calls
- **Peer-to-peer Video**: High-quality video consultation
- **Camera & Mic Controls**: Toggle video and audio during calls
- **Screen Sharing**: Share your screen with the specialist
- **Real-time Chat**: Text messaging during video calls
- **Connection Quality Indicators**: Monitor call quality in real-time
- **Device Selection**: Choose camera and microphone before joining
- **Call Recording Consent**: HIPAA-compliant consent management

### Technical Features
- WebRTC for peer-to-peer connections
- STUN servers for NAT traversal (TURN servers can be added)
- Data channels for real-time chat
- Connection quality monitoring
- Device enumeration and selection
- Screen sharing capability

## �📝 Customization

### Adding Your Contact Information

Edit `index.html`:
- Line ~390: Add phone number
- Line ~395: Update email address
- Social media links at bottom

### Changing Colors

Edit `css/styles.css`:
- Update CSS variables at the top (`:root` section)
- All colors use these variables for easy customization

### Modifying Content

All content is in `index.html`:
- Hero section: Lines 30-90
- Services: Lines 95-180
- About: Lines 185-240
- FAQs: Lines 245-310
- Contact: Lines 315-370

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🚀 Deployment

### Deploy to GitHub Pages

```bash
# Initialize git repository
git init
git add .
git commit -m "Initial commit - CardioMobile Pro website"

# Add remote and push
git remote add origin <your-repo-url>
git push -u origin main

# Enable GitHub Pages in repository settings
```

### Deploy to Netlify

1. Drag and drop the folder to Netlify
2. Or connect your GitHub repository
3. Add environment variables in Netlify dashboard

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## 🔒 Security Notes

- **Never commit API keys** to version control
- Use environment variables in production
- Consider implementing a backend API proxy for API calls
- Add rate limiting for form submissions
- Implement CAPTCHA for production contact forms

## 📞 Customization Guide

This template is designed to be easily customizable for your mobile echocardiogram or sonography business.

### Required Updates:
1. **Company Name**: Replace "CardioMobile Pro" throughout all files
2. **Contact Information**: Update phone numbers, email addresses, and service areas
3. **Professional Credentials**: Add your name, certifications, and education in index.html
4. **Office Location**: Update office addresses in js/admin.js and js/scheduling.js
5. **Service Area**: Modify ZIP codes and cities in js/scheduling.js to match your coverage area

### Optional Customizations:
- Colors and branding in css/styles.css
- Services offered and pricing
- Testimonials and reviews
- AI chatbot responses in js/main.js

## 📄 License

This is a professional website template for mobile echocardiogram and sonography services.

## 🎉 Credits

- Template Name: CardioMobile Pro
- Icons: Font Awesome 6.4.0
- Fonts: Google Fonts (Poppins, Montserrat)
- AI Integration: OpenAI & DeepSeek APIs

---

**Perfect for Mobile Echocardiogram & Sonography Businesses! 🎨✨**
