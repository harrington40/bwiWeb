// ===================================
// Scheduling JavaScript with Smart Algorithms
// ===================================

let selectedDate = null;
let selectedTime = null;
let selectedService = 'mobile-echo';
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// ===================================
// Smart Scheduling Configuration
// ===================================

const SCHEDULING_CONFIG = {
    serviceDurations: {
        'mobile-echo': 60,      // 60 minutes
        'video-consult': 30,     // 30 minutes
        'follow-up': 45          // 45 minutes
    },
    travelTimePerMile: 3,       // 3 minutes per mile
    bufferTime: 15,             // 15 minutes buffer between appointments
    maxDailyAppointments: 10,
    workingHours: {
        start: 9,               // 9 AM
        end: 17                 // 5 PM
    },
    zones: {
        'Jacksonville': { baseTime: 0, priority: 1 },
        'Orange Park': { baseTime: 20, priority: 2 },
        'Jacksonville Beach': { baseTime: 25, priority: 2 },
        'Ponte Vedra': { baseTime: 30, priority: 3 },
        'St. Augustine': { baseTime: 45, priority: 3 }
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initScheduling();
});

function initScheduling() {
    initSmartScheduler();
    generateCalendar(currentMonth, currentYear);
    initServiceSelection();
    initBookingForm();
    
    // Calendar navigation
    document.getElementById('prevMonth').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar(currentMonth, currentYear);
    });
    
    document.getElementById('nextMonth').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        generateCalendar(currentMonth, currentYear);
    });
}
===================================
// Smart Scheduling Algorithm
// ===================================

function initSmartScheduler() {
    // Initialize the scheduling engine
    console.log('Smart Scheduler initialized');
    
    // Add smart recommendations section
    addSmartRecommendationsUI();
}

// Add smart recommendations UI
function addSmartRecommendationsUI() {
    const calendarSection = document.querySelector('.calendar-section');
    if (!calendarSection) return;
    
    const recommendationsDiv = document.createElement('div');
    recommendationsDiv.className = 'smart-recommendations';
    recommendationsDiv.id = 'smartRecommendations';
    recommendationsDiv.style.display = 'none';
    recommendationsDiv.innerHTML = `
        <div class="recommendations-card">
            <h3><i class="fas fa-lightbulb"></i> Smart Recommendations</h3>
            <div id="recommendationsList" class="recommendations-list">
                <!-- AI recommendations will be inserted here -->
            </div>
        </div>
    `;
    
    const appointmentTypes = document.querySelector('.appointment-types');
    if (appointmentTypes) {
        appointmentTypes.parentNode.insertBefore(recommendationsDiv, appointmentTypes);
    }
}

// Calculate optimal time slots based on various factors
async function calculateOptimalSlots(date, serviceType, zipcode) {
    // Simulate fetching existing appointments
    const existingAppointments = await getExistingAppointments(date);
    
    // Get service duration
    const serviceDuration = SCHEDULING_CONFIG.serviceDurations[serviceType];
    
    // Calculate travel time based on zipcode
    const travelTime = calculateTravelTime(zipcode);
    
    // Get all possible slots
    const allSlots = generateAllTimeSlots();
    
    // Score each slot
    const scoredSlots = allSlots.map(slot => {
        return {
            time: slot,
            score: calculateSlotScore(slot, date, existingAppointments, serviceDuration, travelTime),
            available: isSlotAvailable(slot, existingAppointments, serviceDuration)
        };
    });
    
    // Sort by score (highest first)
    scoredSlots.sort((a, b) => b.score - a.score);
    
    return scoredSlots;
}

// Calculate slot score using multiple factors
function calculateSlotScore(slot, date, existingAppointments, serviceDuration, travelTime) {
    let score = 100; // Base score
    
    const slotHour = parseTimeToHour(slot);
    
    // Factor 1: Prefer mid-morning slots (10 AM - 12 PM) - highest efficiency
    if (slotHour >= 10 && slotHour < 12) {
        score += 20;
    } else if (slotHour >= 9 && slotHour < 10) {
        score += 15;
    } else if (slotHour >= 13 && slotHour < 15) {
        score += 10;
    } else if (slotHour >= 15) {
        score -= 5; // Late slots are less preferred
    }
    
    // Factor 2: Minimize gaps in schedule (clustering)
    const gapPenalty = calculateGapPenalty(slot, existingAppointments);
    score -= gapPenalty;
    
    // Factor 3: Consider travel time (prefer slots that minimize travel)
    const travelPenalty = Math.min(travelTime / 2, 20);
    score -= travelPenalty;
    
    // Factor 4: Buffer time compliance
    if (hasAdequateBuffer(slot, existingAppointments, serviceDuration)) {
        score += 15;
    } else {
        score -= 30;
    }
    
    // Factor 5: Prefer earlier slots for mobile services (routing efficiency)
    if (selectedService === 'mobile-echo') {
        score += Math.max(0, 20 - slotHour);
    }
    
    // Factor 6: Day of week optimization
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 1 || dayOfWeek === 2) { // Monday, Tuesday
        score += 5; // Start of week bonus
    } else if (dayOfWeek === 5) { // Friday
        score -= 5; // End of week penalty
    }
    
    return Math.max(0, score);
}

// Calculate gap penalty (prefer continuous scheduling)
function calculateGapPenalty(slot, existingAppointments) {
    if (existingAppointments.length === 0) return 0;
    
    const slotMinutes = parseTimeToMinutes(slot);
    let minGap = Infinity;
    
    existingAppointments.forEach(apt => {
        const aptMinutes = parseTimeToMinutes(apt.time);
        const gap = Math.abs(slotMinutes - aptMinutes);
        
        if (gap < minGap && gap > 60) { // Gaps larger than 1 hour
            minGap = gap;
        }
    });
    
    // Penalize gaps between 60-120 minutes
    if (minGap > 60 && minGap < 120) {
        return 15;
    } else if (minGap >= 120) {
        return 25;
    }
    
    return 0;
}

// Check if slot has adequate buffer time
function hasAdequateBuffer(slot, existingAppointments, serviceDuration) {
    const slotMinutes = parseTimeToMinutes(slot);
    const bufferTime = SCHEDULING_CONFIG.bufferTime;
    
    for (const apt of existingAppointments) {
        const aptMinutes = parseTimeToMinutes(apt.time);
        const timeDiff = Math.abs(slotMinutes - aptMinutes);
        
        if (timeDiff < serviceDuration + bufferTime && timeDiff > 0) {
            return false;
        }
    }
    
    return true;
}

// Calculate travel time based on zipcode/zone
function calculateTravelTime(zipcode) {
    if (!zipcode) return 0;
    
    const zip5 = zipcode.substring(0, 5);
    
    // Jacksonville area zip codes
    const zipZones = {
        '32201': 'Jacksonville',
        '32202': 'Jacksonville',
        '32204': 'Jacksonville',
        '32205': 'Jacksonville',
        '32206': 'Jacksonville',
        '32207': 'Jacksonville',
        '32208': 'Jacksonville',
        '32209': 'Jacksonville',
        '32210': 'Jacksonville',
        '32211': 'Jacksonville',
        '32216': 'Jacksonville',
        '32217': 'Jacksonville',
        '32218': 'Jacksonville',
        '32219': 'Jacksonville',
        '32220': 'Jacksonville',
        '32221': 'Jacksonville',
        '32222': 'Jacksonville',
        '32223': 'Jacksonville',
        '32224': 'Jacksonville',
        '32225': 'Jacksonville',
        '32226': 'Jacksonville',
        '32227': 'Jacksonville',
        '32228': 'Jacksonville',
        '32233': 'Jacksonville Beach',
        '32234': 'Jacksonville Beach',
        '32250': 'Jacksonville Beach',
        '32073': 'Orange Park',
        '32065': 'Orange Park',
        '32082': 'Ponte Vedra',
        '32081': 'Ponte Vedra',
        '32084': 'St. Augustine',
        '32086': 'St. Augustine'
    };
    
    const zone = zipZones[zip5] || 'Jacksonville';
    const zoneConfig = SCHEDULING_CONFIG.zones[zone] || SCHEDULING_CONFIG.zones['Jacksonville'];
    
    return zoneConfig.baseTime;
}

// Check if a slot is available
function isSlotAvailable(slot, existingAppointments, serviceDuration) {
    const slotMinutes = parseTimeToMinutes(slot);
    
    for (const apt of existingAppointments) {
        const aptMinutes = parseTimeToMinutes(apt.time);
        const aptDuration = SCHEDULING_CONFIG.serviceDurations[apt.serviceType];
        
        // Check for overlap
        if (
            (slotMinutes >= aptMinutes && slotMinutes < aptMinutes + aptDuration + SCHEDULING_CONFIG.bufferTime) ||
            (slotMinutes + serviceDuration > aptMinutes && slotMinutes < aptMinutes)
        ) {
            return false;
        }
    }
    
    return true;
}

// Generate all possible time slots
function generateAllTimeSlots() {
    const slots = [];
    const startHour = SCHEDULING_CONFIG.workingHours.start;
    const endHour = SCHEDULING_CONFIG.workingHours.end;
    
    for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const period = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
            const timeStr = `${String(displayHour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`;
            slots.push(timeStr);
        }
    }
    
    return slots;
}

// Parse time string to hour
function parseTimeToHour(timeStr) {
    const [time, period] = timeStr.split(' ');
    let [hours] = time.split(':').map(Number);
    
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    return hours;
}

// Parse time string to minutes since midnight
function parseTimeToMinutes(timeStr) {
    const [time, period] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    return hours * 60 + minutes;
}

// Get existing appointments for a date (simulated)
async function getExistingAppointments(date) {
    // Simulate API call to get existing appointments
    return new Promise((resolve) => {
        // Mock data - in production, fetch from backend
        const mockAppointments = [
            { time: '09:30 AM', serviceType: 'mobile-echo', zone: 'Jacksonville' },
            { time: '02:00 PM', serviceType: 'video-consult', zone: 'Jacksonville' }
        ];
        
        // Randomly return appointments for demo
        const hasAppointments = Math.random() > 0.3;
        setTimeout(() => resolve(hasAppointments ? mockAppointments : []), 500);
    });
}

// Show smart recommendations
async function showSmartRecommendations(date) {
    const zipcode = document.getElementById('zipcode')?.value || '32202';
    const recommendations = await calculateOptimalSlots(date, selectedService, zipcode);
    
    // Filter top 5 available slots
    const topSlots = recommendations.filter(r => r.available).slice(0, 5);
    
    const recommendationsDiv = document.getElementById('smartRecommendations');
    const recommendationsList = document.getElementById('recommendationsList');
    
    if (topSlots.length === 0) {
        recommendationsList.innerHTML = '<p class="no-recommendations">No available slots for this date.</p>';
        recommendationsDiv.style.display = 'block';
        return;
    }
    
    recommendationsList.innerHTML = topSlots.map((slot, index) => {
        const badge = index === 0 ? '<span class="best-badge">Best Match</span>' : '';
        const scoreClass = slot.score >= 110 ? 'excellent' : slot.score >= 90 ? 'good' : 'fair';
        
        return `
            <div class="recommendation-item ${scoreClass}" onclick="selectRecommendedSlot('${slot.time}')">
                <div class="rec-time">
                    <i class="fas fa-clock"></i>
                    <strong>${slot.time}</strong>
                    ${badge}
                </div>
                <div class="rec-details">
                    <div class="rec-score">
                        <div class="score-bar">
                            <div class="score-fill" style="width: ${slot.score}%"></div>
                        </div>
                        <span class="score-label">${Math.round(slot.score)}% optimal</span>
                    </div>
                    <div class="rec-reasons">
                        ${getRecommendationReasons(slot, index)}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    recommendationsDiv.style.display = 'block';
}

// Get recommendation reasons
function getRecommendationReasons(slot, index) {
    const reasons = [];
    const slotHour = parseTimeToHour(slot.time);
    
    if (index === 0) {
        reasons.push('<i class="fas fa-star"></i> Highest efficiency');
    }
    
    if (slotHour >= 10 && slotHour < 12) {
        reasons.push('<i class="fas fa-sun"></i> Optimal time window');
    }
    
    if (slot.score >= 110) {
        reasons.push('<i class="fas fa-route"></i> Minimal travel impact');
    }
    
    if (selectedService === 'mobile-echo') {
        reasons.push('<i class="fas fa-truck-medical"></i> Route optimized');
    }
    
    return reasons.length > 0 ? reasons.join(' ') : '<i class="fas fa-check"></i> Available';
}

// Select recommended slot
function selectRecommendedSlot(time) {
    // Find and click the corresponding time slot
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        if (slot.textContent.trim() === time) {
            slot.click();
            
            // Scroll to time slots
            slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

// 
// Generate Calendar
function generateCalendar(month, year) {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Clear existing calendar
    calendarGrid.innerHTML = '';
    
    // Day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Add empty cells for days before first day of month
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day disabled';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        date.setHours(0, 0, 0, 0);
        
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        dayCell.textContent = day;
        
        // Mark today
        if (date.getTime() === today.getTime()) {
            dayCell.classList.add('today');
        }
        
        // Disable past dates
        if (date < today) {
            dayCell.classList.add('disabled');
        } else {
            dayCell.classList.add('available');
            dayCell.addEventListener('click', () => selectDate(date));
        }
        
        // Mark selected date
        if (selectedDate && date.getTime() === selectedDate.getTime()) {
            dayCell.classList.add('selected');
        }
        
        calendarGrid.appendChild(dayCell);
    }
}

// Select Date
function selectDate(date) {
    selectedDate = date;
    selectedTime = null;
    
    // Update calendar display
    document.querySelectorAll('.calendar-day.selected').forEach(day => {
        day.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // Show smart recommendations
    showSmartRecommendations(date);
    
    // Show time slots
    generateTimeSlots(date);
    document.getElementById('timeSlots').style.display = 'block';
    
    // Update summary
    updateAppointmentS with Smart Algorithm
async function generateTimeSlots(date) {
    const timeSlotsGrid = document.getElementById('timeSlotsGrid');
    timeSlotsGrid.innerHTML = '<div class="loading-slots"><i class="fas fa-spinner fa-spin"></i> Calculating optimal slots...</div>';
    
    // Get zipcode if available
    const zipcode = document.getElementById('zipcode')?.value || '32202';
    
    // Calculate optimal slots
    const optimalSlots = await calculateOptimalSlots(date, selectedService, zipcode);
    
    // Clear loading
    timeSlotsGrid.innerHTML = '';
    
    // Create time slots with smart indicators
    optimalSlots.forEach((slotData, index) => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        
        // Add quality indicator
        if (slotData.available) {
            if (slotData.score >= 110) {
                timeSlot.classList.add('optimal');
                timeSlot.innerHTML = `
                    ${slotData.time}
                    <span class="slot-badge excellent">★</span>
                `;
            } else if (slotData.score >= 90) {
                timeSlot.classList.add('good');
                timeSlot.innerHTML = `${slotData.time}`;
            } else {
                timeSlot.innerHTML = `${slotData.time}`;
            }
            
            timeSlot.addEventListener('click', () => selectTime(slotData.time, timeSlot));
        } else {
            timeSlot.classList.add('booked');
            timeSlot.textContent = slotData.time;
            timeSlot.title = 'This slot is already booked';
        }
        
        // Mark selected time
        if (selectedTime === slotData.time) {
            timeSlot.classList.add('selected');
        }
        
        timeSlotsGrid.appendChild(timeSlot);
    });
    
    // Add legend
    const legend = document.createElement('div');
    legend.className = 'time-slot-legend';
    legend.innerHTML = `
        <div class="legend-item"><span class="legend-star">★</span> Optimal time</div>
        <div class="legend-item"><span class="legend-good">●</span> Good time</div>
        <div class="legend-item"><span class="legend-booked">✕</span> Not available</div>
    `;
    timeSlotsGrid.appendChild(legend   }
        
            
            // Regenerate time slots with new service duration
            if (selectedDate) {
                generateTimeSlots(selectedDate);
                showSmartRecommendations(selectedDate);
            }
        });
    });
    
    // Listen for zipcode changes to update recommendations
    const zipcodeInput = document.getElementById('zipcode');
    if (zipcodeInput) {
        zipcodeInput.addEventListener('blur', () => {
            if (selectedDate) {
                generateTimeSlots(selectedDate);
                showSmartRecommendations(selectedDate);
            }
        });
    }
}

// Select Time
function selectTime(time, element) {
    if (element.classList.contains('booked')) return;
    
    selectedTime = time;
    
    // Update time slots display
    document.querySelectorAll('.time-slot.selected').forEach(slot => {
        slot.classList.remove('selected');
    });
    element.classList.add('selected');
    
    // Update summary
    updateAppointmentSummary();
}

// Service Selection
function initServiceSelection() {
    const serviceRadios = document.querySelectorAll('input[name="serviceType"]');
    serviceRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            selectedService = e.target.value;
            updateAppointmentSummary();
        });
    });
}

// Update Appointment Summary
function updateAppointmentSummary() {
    const summarySection = document.getElementById('appointmentSummary');
    
    if (selectedDate || selectedTime) {
        summarySection.style.display = 'block';
    }
    
    // Update service
    const serviceNames = {
        'mobile-echo': 'Mobile Echocardiogram',
        'video-consult': 'Video Consultation',
        'follow-up': 'Follow-up Visit'
    };
    document.getElementById('summaryService').textContent = serviceNames[selectedService];
    
    // Update date
    if (selectedDate) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('summaryDate').textContent = selectedDate.toLocaleDateString('en-US', options);
    }
    
    // Update time
    if (selectedTime) {
        document.getElementById('summaryTime').textContent = selectedTime;
    }
    
    // Update location
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    if (address && city) {
        document.getElementById('summaryLocation').textContent = `${address}, ${city}`;
    }
}

// Booking Form
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');
    
    // Update summary when address changes
    document.getElementById('address').addEventListener('blur', updateAppointmentSummary);
    document.getElementById('city').addEventListener('blur', updateAppointmentSummary);
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate date and time selection
        if (!selectedDate || !selectedTime) {
            bookingMessage.className = 'booking-message error';
            bookingMessage.textContent = 'Please select a date and time for your appointment.';
            bookingMessage.style.display = 'block';
            setTimeout(() => {
                bookingMessage.style.display = 'none';
            }, 5000);
            return;
        }
        
        // Collect form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            dob: document.getElementById('dob').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            zipcode: document.getElementById('zipcode').value,
            insurance: document.getElementById('insuranceProvider').value,
            referringPhysician: document.getElementById('referringPhysician').value,
            medicalHistory: document.getElementById('medicalHistory').value,
            serviceType: selectedService,
            appointmentDate: selectedDate,
            appointmentTime: selectedTime
        };
        
        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Booking...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await bookAppointment(formData);
            
            // Show confirmation modal
            showConfirmation(formData);
            
        } catch (error) {
            bookingMessage.className = 'booking-message error';
            bookingMessage.textContent = 'Sorry, there was an error booking your appointment. Please try again.';
            bookingMessage.style.display = 'block';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Book Appointment (API call)
async function bookAppointment(data) {
    // Simulate API call
    return new Promise(async (resolve) => {
        console.log('Booking appointment:', data);
        
        // Generate appointment ID
        const appointmentId = 'ES-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 100000);
        
        // Generate directions for technician
        const directions = await generateDirectionsForAppointment(data);
        
        // Schedule automatic reminders
        await scheduleAppointmentReminders(appointmentId, data);
        
        // Send confirmation with directions
        await sendConfirmationWithDirections(appointmentId, data, directions);
        
        // Store appointment
        storeAppointment(appointmentId, data, directions);
        
        setTimeout(() => resolve({ appointmentId, directions }), 2000);
    });
}

// Generate directions for technician to patient location
async function generateDirectionsForAppointment(formData) {
    const patientAddress = `${formData.address}, ${formData.city}, FL ${formData.zipcode}`;
    const officeLocation = '[Your Office Address, City, State ZIP]'; // Update with your office location
    
    const encodedPatient = encodeURIComponent(patientAddress);
    const encodedOffice = encodeURIComponent(officeLocation);
    
    // Calculate travel details using existing algorithms
    const travelTime = calculateTravelTime(formData.zipcode);
    const distance = calculateDistance(formData.zipcode);
    
    return {
        googleMapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${encodedOffice}&destination=${encodedPatient}&travelmode=driving`,
        appleMapsUrl: `https://maps.apple.com/?saddr=${encodedOffice}&daddr=${encodedPatient}`,
        wazeUrl: `https://waze.com/ul?q=${encodedPatient}&navigate=yes`,
        travelTime: travelTime,
        distance: distance,
        patientAddress: patientAddress
    };
}

// Schedule automatic reminders for patient and physician
async function scheduleAppointmentReminders(appointmentId, formData) {
    const aptDate = new Date(formData.appointmentDate);
    const aptTime = formData.appointmentTime;
    
    const reminders = {
        patient: {
            '24-hour': { time: new Date(aptDate - 24 * 60 * 60 * 1000), channel: ['email', 'sms'] },
            '2-hour': { time: new Date(aptDate - 2 * 60 * 60 * 1000), channel: ['sms'] },
            '15-minute': { time: new Date(aptDate - 15 * 60 * 1000), channel: ['sms'] }
        },
        physician: {
            'results-ready': { time: new Date(aptDate.getTime() + 48 * 60 * 60 * 1000), channel: ['email', 'fax'] }
        }
    };
    
    console.log('Reminders scheduled for:', appointmentId, reminders);
    
    // In production: Use job queue (Bull, Agenda) or cron jobs
    // Integrate with Twilio (SMS) and SendGrid (Email)
    
    return { success: true, reminders };
}

// Send confirmation with directions
async function sendConfirmationWithDirections(appointmentId, formData, directions) {
    const message = {
        to: {
            email: formData.email,
            phone: formData.phone
        },
        content: {
            email: {
                subject: `Appointment Confirmed - ${appointmentId}`,
                body: `
                    Dear ${formData.fullName},
                    
                    Your appointment has been confirmed!
                    
                    📅 Date: ${formData.appointmentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    🕐 Time: ${formData.appointmentTime}
                    📍 Location: ${directions.patientAddress}
                    🏥 Service: ${getServiceLabel(formData.serviceType)}
                    
                    🚗 DIRECTIONS TO YOUR LOCATION:
                    Our technician will navigate to you using:
                    - Google Maps: ${directions.googleMapsUrl}
                    - Travel time: ${directions.travelTime}
                    - Distance: ${directions.distance}
                    
                    ⏰ WHAT TO EXPECT:
                    - We'll call 15 minutes before arrival
                    - Please have insurance card ready
                    - Wear comfortable clothing
                    - Results sent to physician in 24-48 hours
                    
                    📧 AUTOMATED REMINDERS:
                    You'll receive reminders:
                    - 24 hours before (Email & SMS)
                    - 2 hours before (SMS)
                    - 15 minutes before arrival (SMS)
                    
                    Questions? Call (XXX) XXX-XXXX
                    
                    Confirmation: ${appointmentId}
                `
            },
            sms: `Appointment Confirmed! ${formData.serviceType} on ${formData.appointmentDate.toLocaleDateString()} at ${formData.appointmentTime}. Address: ${directions.patientAddress}. ID: ${appointmentId}. We'll call 15 min before arrival. (XXX) XXX-XXXX`
        }
    };
    
    console.log('Confirmation sent:', message);
    
    // In production: Send via SendGrid (email) and Twilio (SMS)
    
    return { success: true, sent: new Date().toISOString() };
}

// Store appointment with directions and reminder info
function storeAppointment(appointmentId, formData, directions) {
    const appointment = {
        id: appointmentId,
        patient: {
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            dob: formData.dob,
            insurance: formData.insurance
        },
        location: {
            address: formData.address,
            city: formData.city,
            zipcode: formData.zipcode
        },
        appointment: {
            date: formData.appointmentDate,
            time: formData.appointmentTime,
            serviceType: formData.serviceType
        },
        directions: directions,
        physician: {
            name: formData.referringPhysician
        },
        status: 'confirmed',
        remindersScheduled: true,
        createdAt: new Date().toISOString()
    };
    
    // Store in localStorage for demo
    const appointments = JSON.parse(localStorage.getItem('echoSquadAppointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('echoSquadAppointments', JSON.stringify(appointments));
    
    console.log('Appointment stored:', appointment);
    
    // In production: Store in database (PostgreSQL, MongoDB)
    
    return appointment;
}

// Show Confirmation Modal
function showConfirmation(data) {
    const modal = document.getElementById('confirmationModal');
    const details = document.getElementById('confirmationDetails');
    
    const serviceNames = {
        'mobile-echo': 'Mobile Echocardiogram',
        'video-consult': 'Video Consultation',
        'follow-up': 'Follow-up Visit'
    };
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    
    details.innerHTML = `
        <div class="summary-item">
            <span>Name:</span>
            <strong>${data.fullName}</strong>
        </div>
        <div class="summary-item">
            <span>Service:</span>
            <strong>${serviceNames[data.serviceType]}</strong>
        </div>
        <div class="summary-item">
            <span>Date:</span>
            <strong>${data.appointmentDate.toLocaleDateString('en-US', options)}</strong>
        </div>
        <div class="summary-item">
            <span>Time:</span>
            <strong>${data.appointmentTime}</strong>
        </div>
        <div class="summary-item">
            <span>Location:</span>
            <strong>${data.address}, ${data.city}, FL ${data.zipcode}</strong>
        </div>
        <div class="summary-item">
            <span>Confirmation ID:</span>
            <strong>ES-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000)}</strong>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Confirmation
function closeConfirmation() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    window.location.href = 'index.html';
}

// Add to Calendar
function addToCalendar() {
    if (!selectedDate || !selectedTime) return;
    
    const title = 'Mobile Echocardiogram Appointment';
    const description = 'Mobile Echocardiogram Service';
    const location = document.getElementById('address').value + ', ' + document.getElementById('city').value;
    
    // Create ICS file content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
DTSTART:${formatDateForICS(selectedDate, selectedTime)}
DURATION:PT1H
END:VEVENT
END:VCALENDAR`;
    
    // Create blob and download
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'echo-squad-appointment.ics';
    link.click();
}

// Format date for ICS
function formatDateForICS(date, time) {
    const [timeStr, period] = time.split(' ');
    let [hours, minutes] = timeStr.split(':').map(Number);
    
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hoursStr = String(hours).padStart(2, '0');
    const minutesStr = String(minutes).padStart(2, '0');
    
    return `${year}${month}${day}T${hoursStr}${minutesStr}00`;
}

// Export functions
window.closeConfirmation = closeConfirmation;
window.addToCalendar = addToCalendar;
