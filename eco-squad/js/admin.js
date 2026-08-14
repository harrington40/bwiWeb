// ===================================
// Admin Panel JavaScript with Best Practices
// ===================================

// ===================================
// Data Models & State Management
// ===================================

let currentUser = null;
let appointments = [];
let patients = [];
let physicians = [];
let reminders = [];

// Sample data for demo
const DEMO_DATA = {
    appointments: [
        {
            id: 1,
            patientName: 'John Doe',
            physicianName: 'Dr. Sarah Johnson',
            date: '2026-01-11',
            time: '10:00 AM',
            service: 'mobile-echo',
            status: 'confirmed',
            address: '123 Main St, Jacksonville, FL 32202',
            phone: '(904) 555-0101',
            email: 'john.doe@email.com',
            insurance: 'Blue Cross',
            notes: 'First-time patient, wheelchair accessible required',
            createdAt: '2026-01-05T10:30:00'
        },
        {
            id: 2,
            patientName: 'Jane Smith',
            physicianName: 'Dr. Michael Brown',
            date: '2026-01-11',
            time: '02:00 PM',
            service: 'follow-up',
            status: 'pending',
            address: '456 Oak Ave, Orange Park, FL 32073',
            phone: '(904) 555-0102',
            email: 'jane.smith@email.com',
            insurance: 'Medicare',
            notes: 'Follow-up from previous abnormal findings',
            createdAt: '2026-01-08T14:20:00'
        },
        {
            id: 3,
            patientName: 'Robert Wilson',
            physicianName: 'Dr. Sarah Johnson',
            date: '2026-01-12',
            time: '09:30 AM',
            service: 'mobile-echo',
            status: 'confirmed',
            address: '789 Beach Blvd, Jacksonville Beach, FL 32250',
            phone: '(904) 555-0103',
            email: 'r.wilson@email.com',
            insurance: 'Aetna',
            notes: 'History of AFib',
            createdAt: '2026-01-07T09:15:00'
        }
    ],
    patients: [
        { id: 1, name: 'John Doe', dob: '1965-03-15', phone: '(904) 555-0101', email: 'john.doe@email.com', lastVisit: '2025-12-20' },
        { id: 2, name: 'Jane Smith', dob: '1958-07-22', phone: '(904) 555-0102', email: 'jane.smith@email.com', lastVisit: '2025-11-15' },
        { id: 3, name: 'Robert Wilson', dob: '1972-11-08', phone: '(904) 555-0103', email: 'r.wilson@email.com', lastVisit: '2026-01-03' }
    ],
    physicians: [
        { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', practice: 'Jacksonville Heart Center', phone: '(904) 555-0200', email: 'sjohnson@jhc.com', referrals: 45 },
        { id: 2, name: 'Dr. Michael Brown', specialty: 'Internal Medicine', practice: 'Orange Park Medical Group', phone: '(904) 555-0201', email: 'mbrown@opmg.com', referrals: 32 },
        { id: 3, name: 'Dr. Emily Davis', specialty: 'Family Practice', practice: 'Beach Family Medicine', phone: '(904) 555-0202', email: 'edavis@bfm.com', referrals: 28 }
    ]
};

// ===================================
// Authentication
// ===================================

document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple demo authentication
    if (username === 'admin' && password === 'admin123') {
        currentUser = { username: 'Admin User', role: 'admin' };
        localStorage.setItem('adminLoggedIn', 'true');
        showDashboard();
    } else {
        alert('Invalid credentials. Use admin / admin123 for demo.');
    }
});

document.getElementById('logoutBtn')?.addEventListener('click', function() {
    localStorage.removeItem('adminLoggedIn');
    currentUser = null;
    showLogin();
});

function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    loadDemoData();
    initDashboard();
}

function showLogin() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
}

// ===================================
// Initialization
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        showDashboard();
    }
    initNavigation();
});

function loadDemoData() {
    appointments = [...DEMO_DATA.appointments];
    patients = [...DEMO_DATA.patients];
    physicians = [...DEMO_DATA.physicians];
}

function initDashboard() {
    updateDashboardStats();
    renderRecentAppointments();
    generateReminders();
}

// ===================================
// Navigation
// ===================================

function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            showPage(page);
        });
    });
    
    document.querySelector('.sidebar-toggle')?.addEventListener('click', function() {
        document.querySelector('.admin-sidebar').classList.toggle('collapsed');
    });
}

function showPage(pageName) {
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`)?.classList.add('active');
    
    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        appointments: 'Appointments',
        patients: 'Patients',
        physicians: 'Physicians',
        reminders: 'Reminders',
        reports: 'Reports',
        settings: 'Settings'
    };
    document.getElementById('pageTitle').textContent = titles[pageName] || pageName;
    
    // Show page content
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}Page`)?.classList.add('active');
    
    // Load page-specific data
    switch(pageName) {
        case 'dashboard':
            updateDashboardStats();
            renderRecentAppointments();
            break;
        case 'appointments':
            renderAppointmentsTable();
            break;
        case 'patients':
            renderPatientsTable();
            break;
        case 'physicians':
            renderPhysiciansTable();
            break;
        case 'reminders':
            renderRemindersPage();
            break;
    }
}

// ===================================
// Dashboard
// ===================================

function updateDashboardStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayAppts = appointments.filter(apt => apt.date === today).length;
    const pendingAppts = appointments.filter(apt => apt.status === 'pending').length;
    const activePhysicians = physicians.length;
    
    // Simulate revenue (in production, this would come from billing system)
    const monthlyRevenue = appointments.length * 350; // Average $350 per study
    
    document.getElementById('todayAppts').textContent = todayAppts;
    document.getElementById('pendingAppts').textContent = pendingAppts;
    document.getElementById('activePhysicians').textContent = activePhysicians;
    document.getElementById('monthlyRevenue').textContent = `$${monthlyRevenue.toLocaleString()}`;
}

function renderRecentAppointments() {
    const container = document.getElementById('recentAppointments');
    if (!container) return;
    
    const recentAppts = appointments.slice(0, 5);
    
    const html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Physician</th>
                    <th>Date & Time</th>
                    <th>Service</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${recentAppts.map(apt => `
                    <tr>
                        <td>
                            <div class="patient-cell">
                                <i class="fas fa-user-circle"></i>
                                <div>
                                    <strong>${apt.patientName}</strong>
                                    <small>${apt.phone}</small>
                                </div>
                            </div>
                        </td>
                        <td>${apt.physicianName}</td>
                        <td>
                            <strong>${formatDate(apt.date)}</strong><br>
                            <small>${apt.time}</small>
                        </td>
                        <td>${getServiceLabel(apt.service)}</td>
                        <td><span class="status-badge status-${apt.status}">${apt.status}</span></td>
                        <td>
                            <button class="btn-icon" onclick="viewAppointment(${apt.id})" title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon" onclick="sendDirections(${apt.id})" title="Send Directions">
                                <i class="fas fa-map-marker-alt"></i>
                            </button>
                            <button class="btn-icon" onclick="sendReminder(${apt.id})" title="Send Reminder">
                                <i class="fas fa-bell"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

// ===================================
// Appointments Management
// ===================================

function renderAppointmentsTable() {
    const container = document.getElementById('appointmentsTable');
    if (!container) return;
    
    const html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Physician</th>
                    <th>Date & Time</th>
                    <th>Service</th>
                    <th>Address</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${appointments.map(apt => `
                    <tr>
                        <td>#${apt.id}</td>
                        <td>
                            <div class="patient-cell">
                                <i class="fas fa-user-circle"></i>
                                <div>
                                    <strong>${apt.patientName}</strong>
                                    <small>${apt.phone}</small>
                                </div>
                            </div>
                        </td>
                        <td>${apt.physicianName}</td>
                        <td>
                            <strong>${formatDate(apt.date)}</strong><br>
                            <small>${apt.time}</small>
                        </td>
                        <td>${getServiceLabel(apt.service)}</td>
                        <td>
                            <small>${apt.address}</small>
                            <button class="btn-link" onclick="sendDirections(${apt.id})">
                                <i class="fas fa-directions"></i> Get Directions
                            </button>
                        </td>
                        <td><span class="status-badge status-${apt.status}">${apt.status}</span></td>
                        <td class="action-buttons">
                            <button class="btn-icon" onclick="viewAppointment(${apt.id})" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon" onclick="editAppointment(${apt.id})" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon" onclick="sendReminder(${apt.id})" title="Remind">
                                <i class="fas fa-bell"></i>
                            </button>
                            <button class="btn-icon danger" onclick="cancelAppointment(${apt.id})" title="Cancel">
                                <i class="fas fa-times"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

function filterAppointments() {
    const status = document.getElementById('statusFilter').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const service = document.getElementById('serviceFilter').value;
    
    // Filter logic
    let filtered = [...appointments];
    
    if (status !== 'all') {
        filtered = filtered.filter(apt => apt.status === status);
    }
    if (startDate) {
        filtered = filtered.filter(apt => apt.date >= startDate);
    }
    if (endDate) {
        filtered = filtered.filter(apt => apt.date <= endDate);
    }
    if (service !== 'all') {
        filtered = filtered.filter(apt => apt.service === service);
    }
    
    // Update display with filtered data
    console.log('Filtered appointments:', filtered.length);
}

function resetFilters() {
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    document.getElementById('serviceFilter').value = 'all';
    filterAppointments();
}

// ===================================
// Directions Algorithm (Google Maps Integration)
// ===================================

async function sendDirections(appointmentId) {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (!appointment) return;
    
    // Generate Google Maps directions link
    const directionsData = generateDirectionsLink(appointment);
    
    // Send via email/SMS
    await sendDirectionsNotification(appointment, directionsData);
    
    showNotification('Directions sent successfully!', 'success');
}

function generateDirectionsLink(appointment) {
    const encodedAddress = encodeURIComponent(appointment.address);
    
    // Calculate route optimization
    const officeLocation = '[Your Office Address, City, State ZIP]'; // Update with your office location
    const encodedOffice = encodeURIComponent(officeLocation);
    
    // Google Maps directions URL
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodedOffice}&destination=${encodedAddress}&travelmode=driving`;
    
    // Apple Maps URL (for iOS users)
    const appleMapsUrl = `https://maps.apple.com/?saddr=${encodedOffice}&daddr=${encodedAddress}`;
    
    // Waze URL
    const wazeUrl = `https://waze.com/ul?ll=${appointment.address}&navigate=yes`;
    
    // Calculate estimated travel time (using simple algorithm)
    const travelTime = calculateTravelTime(officeLocation, appointment.address);
    
    // Get turn-by-turn directions summary
    const routeSummary = generateRouteSummary(officeLocation, appointment.address);
    
    return {
        googleMaps: googleMapsUrl,
        appleMaps: appleMapsUrl,
        waze: wazeUrl,
        travelTime: travelTime,
        routeSummary: routeSummary,
        distance: calculateDistance(officeLocation, appointment.address)
    };
}

function calculateTravelTime(origin, destination) {
    // Simple algorithm based on zip code zones
    // In production, use Google Maps Distance Matrix API
    
    const destZip = destination.match(/\d{5}/)?.[0];
    const zones = {
        '32202': 0, '32204': 15, '32205': 20, '32073': 25, '32250': 30, '32082': 35
    };
    
    const baseTime = zones[destZip] || 20;
    return `${baseTime} minutes`;
}

function calculateDistance(origin, destination) {
    // Simple distance calculation
    // In production, use actual geocoding and distance calculation
    const destZip = destination.match(/\d{5}/)?.[0];
    const distances = {
        '32202': '0 mi', '32204': '5 mi', '32205': '8 mi', '32073': '12 mi', '32250': '15 mi', '32082': '18 mi'
    };
    
    return distances[destZip] || '10 mi';
}

function generateRouteSummary(origin, destination) {
    // Generate simple route summary
    // In production, use Google Maps Directions API
    return [
        'Head south on Medical Plaza Dr',
        'Turn right onto Main St',
        'Continue for 5 miles',
        'Destination will be on your right'
    ];
}

async function sendDirectionsNotification(appointment, directionsData) {
    // Simulate sending email/SMS with directions
    const message = `
        Hello ${appointment.patientName.split(' ')[0]},
        
        Your appointment is scheduled for:
        ${formatDate(appointment.date)} at ${appointment.time}
        
        DIRECTIONS TO YOUR LOCATION:
        ${appointment.address}
        
        Estimated arrival time: ${directionsData.travelTime}
        Distance: ${directionsData.distance}
        
        Google Maps: ${directionsData.googleMaps}
        Apple Maps: ${directionsData.appleMaps}
        Waze: ${directionsData.waze}
        
        Our technician will contact you when they are 15 minutes away.
        
        If you need to reschedule, please call us at (XXX) XXX-XXXX.
        
        Thank you,
        CardioMobile Pro Team
    `;
    
    console.log('Sending directions:', message);
    
    // In production, integrate with:
    // - SendGrid/Mailgun for email
    // - Twilio for SMS
    // - Push notifications for mobile app
    
    return { success: true, method: 'email+sms' };
}

// ===================================
// Appointment Reminder System
// ===================================

function generateReminders() {
    reminders = [];
    const now = new Date();
    
    appointments.forEach(apt => {
        const aptDate = new Date(`${apt.date} ${apt.time}`);
        const hoursDiff = (aptDate - now) / (1000 * 60 * 60);
        
        // Generate reminders for upcoming appointments
        if (hoursDiff > 0 && hoursDiff <= 48 && apt.status !== 'cancelled') {
            // 24 hour reminder
            if (hoursDiff <= 24 && hoursDiff > 23) {
                reminders.push({
                    id: `${apt.id}-24hr`,
                    appointmentId: apt.id,
                    type: '24-hour',
                    status: 'pending',
                    scheduledTime: new Date(aptDate - 24 * 60 * 60 * 1000),
                    appointment: apt
                });
            }
            
            // 2 hour reminder
            if (hoursDiff <= 2 && hoursDiff > 1) {
                reminders.push({
                    id: `${apt.id}-2hr`,
                    appointmentId: apt.id,
                    type: '2-hour',
                    status: 'pending',
                    scheduledTime: new Date(aptDate - 2 * 60 * 60 * 1000),
                    appointment: apt
                });
            }
        }
    });
}

async function sendReminder(appointmentId) {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (!appointment) return;
    
    const reminderData = createReminderMessage(appointment);
    await sendReminderNotification(appointment, reminderData);
    
    showNotification('Reminder sent successfully!', 'success');
}

function createReminderMessage(appointment) {
    const aptDate = new Date(`${appointment.date} ${appointment.time}`);
    const now = new Date();
    const hoursUntil = Math.round((aptDate - now) / (1000 * 60 * 60));
    
    return {
        subject: `Reminder: Appointment ${hoursUntil} hours away`,
        body: `
            Hello ${appointment.patientName.split(' ')[0]},
            
            This is a friendly reminder about your upcoming appointment:
            
            📅 Date: ${formatDate(appointment.date)}
            🕐 Time: ${appointment.time}
            📍 Location: ${appointment.address}
            🏥 Service: ${getServiceLabel(appointment.service)}
            👨‍⚕️ Referred by: ${appointment.physicianName}
            
            PREPARATION:
            - Please have your insurance card ready
            - Wear comfortable, loose-fitting clothing
            - No need to fast or take any special preparation
            - If you have previous cardiac studies, please have them available
            
            WHAT TO EXPECT:
            - Our certified technician will arrive at your location
            - The procedure takes approximately ${getServiceDuration(appointment.service)} minutes
            - Results will be sent to your physician within 24-48 hours
            
            Need to reschedule? Call us at (XXX) XXX-XXXX
            
            Questions? Reply to this message or call our office.
            
            Thank you,
            CardioMobile Pro Team
        `,
        sms: `Appointment Reminder: Your ${getServiceLabel(appointment.service)} appointment is ${hoursUntil} hours away (${appointment.date} at ${appointment.time}). Address: ${appointment.address}. Questions? Call (XXX) XXX-XXXX`
    };
}

async function sendReminderNotification(appointment, reminderData) {
    console.log('Sending reminder to:', appointment.email, appointment.phone);
    console.log('Email:', reminderData.subject);
    console.log('SMS:', reminderData.sms);
    
    // In production, integrate with:
    // - Email service (SendGrid, AWS SES)
    // - SMS service (Twilio)
    // - Push notification service
    
    // Update reminder statistics
    updateReminderStats();
    
    return { success: true, channels: ['email', 'sms'] };
}

function sendBulkReminders() {
    const upcomingAppts = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        const now = new Date();
        const daysDiff = (aptDate - now) / (1000 * 60 * 60 * 24);
        return daysDiff >= 0 && daysDiff <= 2 && apt.status !== 'cancelled';
    });
    
    let sent = 0;
    upcomingAppts.forEach(apt => {
        sendReminder(apt.id);
        sent++;
    });
    
    showNotification(`Sent ${sent} bulk reminders successfully!`, 'success');
}

function renderRemindersPage() {
    updateReminderStats();
    renderRemindersSchedule();
}

function updateReminderStats() {
    // Simulate statistics
    document.getElementById('emailsSent').textContent = Math.floor(Math.random() * 50) + 20;
    document.getElementById('smsSent').textContent = Math.floor(Math.random() * 40) + 15;
    document.getElementById('confirmationRate').textContent = (85 + Math.random() * 10).toFixed(1) + '%';
}

function renderRemindersSchedule() {
    const container = document.getElementById('remindersSchedule');
    if (!container) return;
    
    generateReminders();
    
    const html = reminders.map(reminder => `
        <div class="reminder-item">
            <div class="reminder-icon">
                <i class="fas ${reminder.type === '24-hour' ? 'fa-calendar-day' : 'fa-clock'}"></i>
            </div>
            <div class="reminder-details">
                <h4>${reminder.appointment.patientName}</h4>
                <p>Appointment: ${formatDate(reminder.appointment.date)} at ${reminder.appointment.time}</p>
                <small>Reminder Type: ${reminder.type}</small>
            </div>
            <div class="reminder-actions">
                <button class="btn btn-sm btn-primary" onclick="sendReminder(${reminder.appointmentId})">
                    <i class="fas fa-paper-plane"></i> Send Now
                </button>
                <span class="status-badge status-${reminder.status}">${reminder.status}</span>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html || '<p class="no-data">No upcoming reminders</p>';
}

// ===================================
// Patients & Physicians Management
// ===================================

function renderPatientsTable() {
    const container = document.getElementById('patientsTable');
    if (!container) return;
    
    const html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Date of Birth</th>
                    <th>Contact</th>
                    <th>Last Visit</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${patients.map(patient => `
                    <tr>
                        <td>#${patient.id}</td>
                        <td><strong>${patient.name}</strong></td>
                        <td>${formatDate(patient.dob)}</td>
                        <td>
                            ${patient.phone}<br>
                            <small>${patient.email}</small>
                        </td>
                        <td>${formatDate(patient.lastVisit)}</td>
                        <td>
                            <button class="btn-icon" onclick="viewPatient(${patient.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon" onclick="editPatient(${patient.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

function renderPhysiciansTable() {
    const container = document.getElementById('physiciansTable');
    if (!container) return;
    
    const html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Specialty</th>
                    <th>Practice</th>
                    <th>Contact</th>
                    <th>Total Referrals</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${physicians.map(physician => `
                    <tr>
                        <td>#${physician.id}</td>
                        <td><strong>${physician.name}</strong></td>
                        <td>${physician.specialty}</td>
                        <td>${physician.practice}</td>
                        <td>
                            ${physician.phone}<br>
                            <small>${physician.email}</small>
                        </td>
                        <td><span class="badge-count">${physician.referrals}</span></td>
                        <td>
                            <button class="btn-icon" onclick="viewPhysician(${physician.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon" onclick="editPhysician(${physician.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

function searchPatients() {
    const searchTerm = document.getElementById('patientSearch').value.toLowerCase();
    // Implement search logic
    console.log('Searching patients:', searchTerm);
}

// ===================================
// Utility Functions
// ===================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getServiceLabel(serviceCode) {
    const labels = {
        'mobile-echo': 'Mobile Echocardiogram',
        'video-consult': 'Video Consultation',
        'follow-up': 'Follow-up Visit'
    };
    return labels[serviceCode] || serviceCode;
}

function getServiceDuration(serviceCode) {
    const durations = {
        'mobile-echo': '45-60',
        'video-consult': '20-30',
        'follow-up': '30-45'
    };
    return durations[serviceCode] || '30-45';
}

function showNotification(message, type = 'info') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===================================
// Action Handlers (Placeholders for modals/detailed views)
// ===================================

function viewAppointment(id) {
    const apt = appointments.find(a => a.id === id);
    alert(`Viewing appointment details for ${apt.patientName}\n\nIn production, this would open a detailed modal with full appointment information.`);
}

function editAppointment(id) {
    alert('Edit appointment modal would open here');
}

function cancelAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        const apt = appointments.find(a => a.id === id);
        apt.status = 'cancelled';
        renderAppointmentsTable();
        showNotification('Appointment cancelled', 'success');
    }
}

function viewPatient(id) {
    alert('Patient detail modal would open here');
}

function editPatient(id) {
    alert('Edit patient modal would open here');
}

function viewPhysician(id) {
    alert('Physician detail modal would open here');
}

function editPhysician(id) {
    alert('Edit physician modal would open here');
}

function openNewAppointmentModal() {
    alert('New appointment modal would open here');
}

function openNewPhysicianModal() {
    alert('New physician modal would open here');
}

// Auto-refresh dashboard every 60 seconds
setInterval(() => {
    if (document.getElementById('dashboardPage')?.classList.contains('active')) {
        updateDashboardStats();
    }
}, 60000);
