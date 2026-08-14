# CardioMobile Pro - Quick Start Guide

## 🚀 Website Template Ready!

This is a professional website template for Mobile Echocardiogram and Sonography Services.

### Server Status
✅ **Currently Running**: http://localhost:8081

### What's New

#### 📅 **Scheduling System** (scheduling.html)
- Interactive calendar for date selection
- Time slot booking with availability
- Service type selection (Mobile Echo, Video Consult, Follow-up)
- Complete patient information form
- Insurance provider options
- Appointment confirmation with email
- Calendar download (.ics file)

#### 🎥 **Video Consultation** (video-consultation.html)
- **WebRTC-powered video calls**
- Camera and microphone preview
- Device selection (multiple cameras/mics)
- Real-time video consultation
- Screen sharing capability
- In-call chat messaging
- Connection quality indicators
- Call timer and participant counter
- Post-call feedback system

### 🎨 Pages Available

1. **Homepage** (index.html)
   - Hero section with animations
   - Services overview
   - About section
   - FAQs with AI assistant
   - Contact form
   - Links to Schedule & Video Consult

2. **Scheduling** (scheduling.html)
   - Full appointment booking system
   - Calendar interface
   - Time slot selection
   - Patient information form

3. **Video Consultation** (video-consultation.html)
   - Pre-call device setup
   - Video consultation room
   - Real-time communication
   - Post-call summary

### 🤖 AI Features (Already Configured)

✅ **OpenAI API**: Configured for ChatGPT
✅ **DeepSeek API**: Configured for advanced reasoning
- Click "AI Helper" button to chat
- Ask questions about services, pricing, appointments
- Get instant intelligent responses

### 📱 Features Highlights

#### Scheduling Features:
- ✅ Interactive calendar with month navigation
- ✅ Available/booked time slot indicators
- ✅ Real-time appointment summary
- ✅ Form validation
- ✅ Confirmation modal
- ✅ Add to calendar functionality

#### Video Consultation Features:
- ✅ WebRTC peer-to-peer video
- ✅ Camera preview before joining
- ✅ Device selection
- ✅ Toggle camera/microphone
- ✅ Screen sharing
- ✅ Real-time chat
- ✅ Connection quality monitoring
- ✅ Call duration timer
- ✅ Star rating feedback

### 🔧 How to Use

#### For Scheduling:
1. Open http://localhost:8080
2. Click "Schedule Now" or navigate to Scheduling page
3. Select date from calendar
4. Choose available time slot
5. Pick service type
6. Fill in patient details
7. Submit and get confirmation

#### For Video Consultation:
1. Navigate to Video Consult page
2. Allow camera/microphone access
3. Test your devices
4. Enter patient name and appointment ID
5. Click "Join Consultation"
6. Wait for doctor to join
7. Use controls for camera, mic, screen share, chat
8. End call when finished
9. Provide feedback

### 🌐 Testing Locally

**Currently Running On:**
```
http://localhost:8080
```

**Pages to Visit:**
- Homepage: http://localhost:8080/
- Scheduling: http://localhost:8080/scheduling.html
- Video Consult: http://localhost:8080/video-consultation.html

### 🎯 Key Technologies

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript ES6+**: Interactive functionality
- **WebRTC**: Real-time video communication
- **AI Integration**: DeepSeek + OpenAI
- **Font Awesome**: Icons
- **Google Fonts**: Poppins typography

### 📋 Browser Requirements

**For Video Consultation, you need:**
- Chrome 60+ (Recommended)
- Firefox 60+
- Safari 11+
- Edge 79+

**Permissions Required:**
- Camera access
- Microphone access
- (Optional) Screen sharing

### 🔐 Security Notes

1. **API Keys**: Already configured in `.env` and `main.js`
2. **WebRTC**: Uses STUN servers for connectivity
3. **Privacy**: Video calls use peer-to-peer connection
4. **HIPAA**: Consent management for call recording

### 🚀 Next Steps

1. **Test the Website**:
   - Visit http://localhost:8080
   - Try booking an appointment
   - Test video consultation with camera/mic

2. **Customize Content**:
   - Update contact information
   - Add real phone numbers
   - Customize service descriptions

3. **Production Setup**:
   - Add TURN servers for better WebRTC connectivity
   - Set up signaling server for production
   - Implement backend for appointments
   - Add email notifications
   - Set up payment processing

4. **Deploy**:
   - GitHub Pages (static hosting)
   - Netlify (with serverless functions)
   - Vercel (with API routes)
   - AWS S3 + CloudFront

### 📞 Production Considerations

**For Video Consultation in Production:**
1. **Signaling Server**: Implement WebSocket server for WebRTC signaling
2. **TURN Servers**: Add TURN servers for NAT traversal (Twilio, coturn, etc.)
3. **Backend API**: Store appointments, user data, call records
4. **Authentication**: User login and appointment verification
5. **Recording**: Video call recording if required
6. **Compliance**: HIPAA compliance for medical data

**For Scheduling in Production:**
1. **Backend API**: Store appointments in database
2. **Email Service**: Send confirmation emails (SendGrid, AWS SES)
3. **Calendar Integration**: Sync with Google Calendar, Outlook
4. **Payment Gateway**: Stripe for self-pay options
5. **SMS Notifications**: Appointment reminders (Twilio)

### 🎉 Template Features Complete!

Your CardioMobile Pro template includes:
✅ Modern, eye-catching design
✅ AI-powered chat assistance
✅ Full appointment scheduling
✅ Video consultation capability
✅ Mobile responsive design
✅ Smooth animations
✅ Ready to customize for your business

## 🔧 Required Customizations

Before deploying for your business, update:

1. **Company Information**
   - Replace "CardioMobile Pro" with your business name
   - Update "[Your Name], [Credentials]" in About section
   - Add your education and certifications

2. **Contact Details**
   - Replace "(XXX) XXX-XXXX" with your phone number
   - Update "info@yourcompany.com" with your email
   - Change "[Your City, State]" to your service area

3. **Location Data**
   - Update office address in js/admin.js and js/scheduling.js
   - Modify ZIP codes in js/scheduling.js for your service area

4. **Branding** (Optional)
   - Customize colors in css/styles.css
   - Update logo and company tagline

**Ready to launch your mobile echocardiogram business online! 🚀**

---

Need help? Check the README.md for detailed documentation.
