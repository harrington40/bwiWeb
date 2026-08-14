// ===================================
// Video Consultation Page JavaScript
// ===================================

let webrtcManager = null;
let callStartTime = null;
let callTimer = null;
let waitingTimer = null;
let waitingStartTime = null;
let isScreenSharing = false;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initVideoConsultation();
});

async function initVideoConsultation() {
    webrtcManager = new WebRTCManager();
    
    try {
        // Initialize devices
        await webrtcManager.initializeDevices();
        
        // Check connection quality
        checkConnectionQuality();
        
        // Setup device change listeners
        setupDeviceListeners();
        
        // Setup join form
        setupJoinForm();
        
    } catch (error) {
        console.error('Error initializing video consultation:', error);
        showError('Unable to access camera/microphone. Please check permissions.');
    }
}

// Setup device listeners
function setupDeviceListeners() {
    const cameraSelect = document.getElementById('cameraSelect');
    const microphoneSelect = document.getElementById('microphoneSelect');
    
    if (cameraSelect) {
        cameraSelect.addEventListener('change', async (e) => {
            if (webrtcManager.localStream) {
                await webrtcManager.getUserMedia(e.target.value, null);
                updatePreview();
            }
        });
    }
    
    if (microphoneSelect) {
        microphoneSelect.addEventListener('change', async (e) => {
            if (webrtcManager.localStream) {
                await webrtcManager.getUserMedia(null, e.target.value);
            }
        });
    }
}

// Toggle video in preview
async function toggleVideo() {
    const btn = document.getElementById('toggleVideoBtn');
    const overlay = document.getElementById('previewOverlay');
    const preview = document.getElementById('localPreview');
    
    if (!webrtcManager.localStream) {
        // Start video
        try {
            const stream = await webrtcManager.getUserMedia();
            preview.srcObject = stream;
            overlay.style.display = 'none';
            btn.innerHTML = '<i class="fas fa-video"></i><span>Camera On</span>';
            btn.classList.add('active');
        } catch (error) {
            showError('Unable to access camera');
        }
    } else {
        // Toggle video
        const isEnabled = webrtcManager.toggleVideo();
        if (isEnabled) {
            overlay.style.display = 'none';
            btn.innerHTML = '<i class="fas fa-video"></i><span>Camera On</span>';
            btn.classList.add('active');
        } else {
            overlay.style.display = 'flex';
            btn.innerHTML = '<i class="fas fa-video-slash"></i><span>Camera Off</span>';
            btn.classList.remove('active');
        }
    }
}

// Toggle audio in preview
function toggleAudio() {
    const btn = document.getElementById('toggleAudioBtn');
    
    if (webrtcManager.localStream) {
        const isEnabled = webrtcManager.toggleAudio();
        if (isEnabled) {
            btn.innerHTML = '<i class="fas fa-microphone"></i><span>Mic On</span>';
            btn.classList.add('active');
            btn.classList.remove('muted');
        } else {
            btn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Mic Off</span>';
            btn.classList.remove('active');
            btn.classList.add('muted');
        }
    }
}

// Update preview
function updatePreview() {
    const preview = document.getElementById('localPreview');
    if (webrtcManager.localStream) {
        preview.srcObject = webrtcManager.localStream;
    }
}

// Check connection quality
async function checkConnectionQuality() {
    const qualityElement = document.getElementById('connectionQuality');
    
    // Simple connection test
    try {
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        
        if (connection) {
            const effectiveType = connection.effectiveType;
            const qualities = {
                'slow-2g': 'Poor',
                '2g': 'Fair',
                '3g': 'Good',
                '4g': 'Excellent'
            };
            qualityElement.textContent = qualities[effectiveType] || 'Good';
        } else {
            qualityElement.textContent = 'Good';
        }
    } catch (error) {
        qualityElement.textContent = 'Unknown';
    }
}

// Setup join form
function setupJoinForm() {
    const form = document.getElementById('joinForm');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const patientName = document.getElementById('patientName').value;
        const appointmentId = document.getElementById('appointmentId').value;
        const consentCheck = document.getElementById('consentCheck').checked;
        
        if (!consentCheck) {
            showError('Please consent to the video recording');
            return;
        }
        
        // Start the call
        await startCall(patientName, appointmentId);
    });
}

// Start call
async function startCall(patientName, appointmentId) {
    try {
        // Ensure we have media stream
        if (!webrtcManager.localStream) {
            await webrtcManager.getUserMedia();
        }
        
        // Create peer connection
        webrtcManager.createPeerConnection();
        
        // Hide lobby, show call section
        document.getElementById('lobbySection').style.display = 'none';
        document.getElementById('callSection').style.display = 'block';
        
        // Setup local video
        const localVideo = document.getElementById('localVideo');
        localVideo.srcObject = webrtcManager.localStream;
        
        // Start waiting timer
        startWaitingTimer();
        
        // Simulate doctor joining after a delay
        setTimeout(() => {
            doctorJoined('Dr. Sarah Johnson');
        }, 5000);
        
        // Create offer
        await webrtcManager.createOffer();
        
    } catch (error) {
        console.error('Error starting call:', error);
        showError('Unable to start call. Please try again.');
    }
}

// Doctor joined
function doctorJoined(doctorName) {
    // Hide waiting overlay
    document.getElementById('waitingOverlay').style.display = 'none';
    
    // Stop waiting timer
    clearInterval(waitingTimer);
    
    // Update remote info
    document.getElementById('remoteName').textContent = doctorName;
    
    // Setup remote video (simulated for demo)
    setupRemoteVideo();
    
    // Start call timer
    startCallTimer();
    
    // Add system message to chat
    addSystemMessage(`${doctorName} has joined the consultation`);
}

// Setup remote video (simulated)
function setupRemoteVideo() {
    const remoteVideo = document.getElementById('remoteVideo');
    
    // In production, this would be the actual remote stream
    // For demo, we'll use a placeholder or mirror
    if (webrtcManager.remoteStream) {
        remoteVideo.srcObject = webrtcManager.remoteStream;
    } else {
        // Simulate with local stream for demo
        remoteVideo.srcObject = webrtcManager.localStream;
    }
}

// Start waiting timer
function startWaitingTimer() {
    waitingStartTime = Date.now();
    waitingTimer = setInterval(() => {
        const elapsed = Math.floor((Date.now() - waitingStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('waitingTimer').textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Start call timer
function startCallTimer() {
    callStartTime = Date.now();
    callTimer = setInterval(() => {
        const elapsed = Math.floor((Date.now() - callStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('callTimer').textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Toggle video during call
function toggleCallVideo() {
    const btn = document.getElementById('callToggleVideo');
    const localWrapper = document.getElementById('localVideoWrapper');
    
    const isEnabled = webrtcManager.toggleVideo();
    if (isEnabled) {
        btn.innerHTML = '<i class="fas fa-video"></i>';
        btn.classList.remove('muted');
        localWrapper.style.opacity = '1';
    } else {
        btn.innerHTML = '<i class="fas fa-video-slash"></i>';
        btn.classList.add('muted');
        localWrapper.style.opacity = '0.5';
    }
}

// Toggle audio during call
function toggleCallAudio() {
    const btn = document.getElementById('callToggleAudio');
    
    const isEnabled = webrtcManager.toggleAudio();
    if (isEnabled) {
        btn.innerHTML = '<i class="fas fa-microphone"></i>';
        btn.classList.remove('muted');
    } else {
        btn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        btn.classList.add('muted');
    }
}

// Toggle screen share
async function toggleScreenShare() {
    try {
        if (!isScreenSharing) {
            await webrtcManager.startScreenShare();
            isScreenSharing = true;
            addSystemMessage('Screen sharing started');
        } else {
            webrtcManager.stopScreenShare();
            isScreenSharing = false;
            addSystemMessage('Screen sharing stopped');
        }
    } catch (error) {
        console.error('Screen share error:', error);
        showError('Unable to share screen');
    }
}

// End call
function endCall() {
    // Stop timers
    clearInterval(callTimer);
    clearInterval(waitingTimer);
    
    // Calculate duration
    const duration = callStartTime ? Math.floor((Date.now() - callStartTime) / 1000) : 0;
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    const durationText = `${minutes} minutes ${seconds} seconds`;
    
    // Close WebRTC connection
    webrtcManager.close();
    
    // Hide call section
    document.getElementById('callSection').style.display = 'none';
    
    // Show ended section
    document.getElementById('endedSection').style.display = 'block';
    
    // Update ended section
    document.getElementById('finalDuration').textContent = durationText;
    document.getElementById('finalDoctorName').textContent = document.getElementById('remoteName').textContent;
    document.getElementById('finalDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    });
    
    // Setup star rating
    setupStarRating();
}

// Chat functionality
function toggleChat() {
    const chatPanel = document.getElementById('chatPanel');
    const badge = document.getElementById('chatBadge');
    
    chatPanel.classList.toggle('open');
    
    if (chatPanel.classList.contains('open')) {
        badge.style.display = 'none';
        badge.textContent = '0';
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add to UI
    addChatMessageToUI('user', message);
    
    // Send via data channel
    webrtcManager.sendMessage({ text: message, sender: 'user' });
    
    // Clear input
    input.value = '';
    
    // Simulate doctor response
    setTimeout(() => {
        const responses = [
            'Thank you for sharing that information.',
            'I understand. Let me review your records.',
            'That\'s helpful to know.',
            'I\'ll make a note of that in your file.'
        ];
        const response = responses[Math.floor(Math.random() * responses.length)];
        addChatMessageToUI('doctor', response);
    }, 2000);
}

function addChatMessageToUI(sender, text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;
    
    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Show badge if chat is closed
    const chatPanel = document.getElementById('chatPanel');
    if (!chatPanel.classList.contains('open') && sender === 'doctor') {
        const badge = document.getElementById('chatBadge');
        badge.style.display = 'flex';
        const count = parseInt(badge.textContent) || 0;
        badge.textContent = count + 1;
    }
}

function addSystemMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message system';
    messageDiv.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Star rating
function setupStarRating() {
    const stars = document.querySelectorAll('.star-rating i');
    let selectedRating = 0;
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.rating);
            updateStars(selectedRating);
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.dataset.rating);
            updateStars(rating);
        });
    });
    
    document.querySelector('.star-rating').addEventListener('mouseleave', () => {
        updateStars(selectedRating);
    });
    
    function updateStars(rating) {
        stars.forEach(star => {
            const starRating = parseInt(star.dataset.rating);
            if (starRating <= rating) {
                star.classList.remove('far');
                star.classList.add('fas');
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
            }
        });
    }
}

// Submit feedback
async function submitFeedback() {
    const rating = document.querySelectorAll('.star-rating .fas').length;
    const feedback = document.getElementById('feedbackText').value;
    
    if (rating === 0) {
        showError('Please select a rating');
        return;
    }
    
    // Submit feedback (API call)
    console.log('Feedback:', { rating, feedback });
    
    // Show success message
    alert('Thank you for your feedback!');
}

// Show error message
function showError(message) {
    alert(message); // In production, use a better UI notification
}

// Export functions
window.toggleVideo = toggleVideo;
window.toggleAudio = toggleAudio;
window.toggleCallVideo = toggleCallVideo;
window.toggleCallAudio = toggleCallAudio;
window.toggleScreenShare = toggleScreenShare;
window.endCall = endCall;
window.toggleChat = toggleChat;
window.handleChatKeyPress = handleChatKeyPress;
window.sendChatMessage = sendChatMessage;
window.addChatMessageToUI = addChatMessageToUI;
window.submitFeedback = submitFeedback;
