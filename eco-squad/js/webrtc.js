// ===================================
// WebRTC JavaScript for Video Consultation
// ===================================

class WebRTCManager {
    constructor() {
        this.localStream = null;
        this.remoteStream = null;
        this.peerConnection = null;
        this.isVideoEnabled = false;
        this.isAudioEnabled = false;
        this.dataChannel = null;
        
        // STUN/TURN servers (use free STUN servers or add your own TURN servers)
        this.iceServers = {
            iceServers: [
                { urls: 'stun:stun.l.google.com:19302' },
                { urls: 'stun:stun1.l.google.com:19302' },
                { urls: 'stun:stun2.l.google.com:19302' }
            ]
        };
    }
    
    // Initialize media devices
    async initializeDevices() {
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const cameras = devices.filter(device => device.kind === 'videoinput');
            const microphones = devices.filter(device => device.kind === 'audioinput');
            
            this.populateDeviceSelect('cameraSelect', cameras);
            this.populateDeviceSelect('microphoneSelect', microphones);
            
            return { cameras, microphones };
        } catch (error) {
            console.error('Error enumerating devices:', error);
            throw error;
        }
    }
    
    populateDeviceSelect(selectId, devices) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        select.innerHTML = '';
        
        if (devices.length === 0) {
            const option = document.createElement('option');
            option.textContent = 'No devices found';
            select.appendChild(option);
            return;
        }
        
        devices.forEach((device, index) => {
            const option = document.createElement('option');
            option.value = device.deviceId;
            option.textContent = device.label || `Device ${index + 1}`;
            select.appendChild(option);
        });
    }
    
    // Get user media stream
    async getUserMedia(videoDeviceId = null, audioDeviceId = null) {
        const constraints = {
            video: videoDeviceId 
                ? { deviceId: { exact: videoDeviceId } }
                : { width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: audioDeviceId
                ? { deviceId: { exact: audioDeviceId } }
                : { echoCancellation: true, noiseSuppression: true }
        };
        
        try {
            this.localStream = await navigator.mediaDevices.getUserMedia(constraints);
            this.isVideoEnabled = true;
            this.isAudioEnabled = true;
            return this.localStream;
        } catch (error) {
            console.error('Error accessing media devices:', error);
            throw error;
        }
    }
    
    // Create peer connection
    createPeerConnection() {
        this.peerConnection = new RTCPeerConnection(this.iceServers);
        
        // Add local stream tracks
        if (this.localStream) {
            this.localStream.getTracks().forEach(track => {
                this.peerConnection.addTrack(track, this.localStream);
            });
        }
        
        // Handle remote stream
        this.peerConnection.ontrack = (event) => {
            if (!this.remoteStream) {
                this.remoteStream = new MediaStream();
            }
            event.streams[0].getTracks().forEach(track => {
                this.remoteStream.addTrack(track);
            });
        };
        
        // Handle ICE candidates
        this.peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
                // Send candidate to remote peer via signaling server
                this.sendSignalingMessage({
                    type: 'ice-candidate',
                    candidate: event.candidate
                });
            }
        };
        
        // Handle connection state changes
        this.peerConnection.onconnectionstatechange = () => {
            console.log('Connection state:', this.peerConnection.connectionState);
            this.updateConnectionIndicator(this.peerConnection.connectionState);
        };
        
        // Create data channel for chat
        this.dataChannel = this.peerConnection.createDataChannel('chat');
        this.setupDataChannel();
        
        // Handle incoming data channel
        this.peerConnection.ondatachannel = (event) => {
            this.dataChannel = event.channel;
            this.setupDataChannel();
        };
    }
    
    // Setup data channel
    setupDataChannel() {
        this.dataChannel.onopen = () => {
            console.log('Data channel opened');
        };
        
        this.dataChannel.onmessage = (event) => {
            const message = JSON.parse(event.data);
            this.handleIncomingMessage(message);
        };
    }
    
    // Send message via data channel
    sendMessage(message) {
        if (this.dataChannel && this.dataChannel.readyState === 'open') {
            this.dataChannel.send(JSON.stringify(message));
        }
    }
    
    // Handle incoming message
    handleIncomingMessage(message) {
        // Will be implemented in video-consultation.js
        if (window.addChatMessageToUI) {
            window.addChatMessageToUI('doctor', message.text);
        }
    }
    
    // Create offer
    async createOffer() {
        try {
            const offer = await this.peerConnection.createOffer();
            await this.peerConnection.setLocalDescription(offer);
            
            // Send offer to remote peer via signaling server
            this.sendSignalingMessage({
                type: 'offer',
                sdp: offer
            });
            
            return offer;
        } catch (error) {
            console.error('Error creating offer:', error);
            throw error;
        }
    }
    
    // Create answer
    async createAnswer(offer) {
        try {
            await this.peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
            const answer = await this.peerConnection.createAnswer();
            await this.peerConnection.setLocalDescription(answer);
            
            // Send answer to remote peer via signaling server
            this.sendSignalingMessage({
                type: 'answer',
                sdp: answer
            });
            
            return answer;
        } catch (error) {
            console.error('Error creating answer:', error);
            throw error;
        }
    }
    
    // Handle received answer
    async handleAnswer(answer) {
        try {
            await this.peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
        } catch (error) {
            console.error('Error handling answer:', error);
            throw error;
        }
    }
    
    // Handle received ICE candidate
    async handleIceCandidate(candidate) {
        try {
            await this.peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (error) {
            console.error('Error adding ICE candidate:', error);
        }
    }
    
    // Toggle video
    toggleVideo() {
        if (this.localStream) {
            const videoTrack = this.localStream.getVideoTracks()[0];
            if (videoTrack) {
                videoTrack.enabled = !videoTrack.enabled;
                this.isVideoEnabled = videoTrack.enabled;
                return this.isVideoEnabled;
            }
        }
        return false;
    }
    
    // Toggle audio
    toggleAudio() {
        if (this.localStream) {
            const audioTrack = this.localStream.getAudioTracks()[0];
            if (audioTrack) {
                audioTrack.enabled = !audioTrack.enabled;
                this.isAudioEnabled = audioTrack.enabled;
                return this.isAudioEnabled;
            }
        }
        return false;
    }
    
    // Screen sharing
    async startScreenShare() {
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({
                video: { cursor: 'always' },
                audio: false
            });
            
            const screenTrack = screenStream.getVideoTracks()[0];
            const sender = this.peerConnection.getSenders().find(s => s.track.kind === 'video');
            
            if (sender) {
                sender.replaceTrack(screenTrack);
            }
            
            screenTrack.onended = () => {
                // Restore video track
                const videoTrack = this.localStream.getVideoTracks()[0];
                if (sender && videoTrack) {
                    sender.replaceTrack(videoTrack);
                }
            };
            
            return screenStream;
        } catch (error) {
            console.error('Error sharing screen:', error);
            throw error;
        }
    }
    
    // Stop screen sharing
    stopScreenShare() {
        const videoTrack = this.localStream.getVideoTracks()[0];
        const sender = this.peerConnection.getSenders().find(s => s.track.kind === 'video');
        
        if (sender && videoTrack) {
            sender.replaceTrack(videoTrack);
        }
    }
    
    // Close connection
    close() {
        if (this.localStream) {
            this.localStream.getTracks().forEach(track => track.stop());
        }
        
        if (this.dataChannel) {
            this.dataChannel.close();
        }
        
        if (this.peerConnection) {
            this.peerConnection.close();
        }
        
        this.localStream = null;
        this.remoteStream = null;
        this.peerConnection = null;
        this.dataChannel = null;
    }
    
    // Signaling (mock implementation - replace with actual WebSocket or signaling server)
    sendSignalingMessage(message) {
        console.log('Sending signaling message:', message);
        // In production, send this via WebSocket to signaling server
        // For demo, we'll simulate this
        this.simulateSignalingServer(message);
    }
    
    // Simulate signaling server for demo
    simulateSignalingServer(message) {
        // This is a mock for demonstration
        // In production, implement proper signaling server with WebSocket
        setTimeout(() => {
            if (message.type === 'offer') {
                // Simulate receiving answer
                console.log('Simulated: Received answer');
            } else if (message.type === 'ice-candidate') {
                console.log('Simulated: Exchanged ICE candidate');
            }
        }, 100);
    }
    
    // Update connection indicator
    updateConnectionIndicator(state) {
        const indicator = document.getElementById('connectionIndicator');
        if (!indicator) return;
        
        const states = {
            'connecting': { text: 'Connecting...', color: '#ffa502' },
            'connected': { text: 'Excellent', color: '#00b894' },
            'disconnected': { text: 'Disconnected', color: '#ff4757' },
            'failed': { text: 'Failed', color: '#ff4757' }
        };
        
        const status = states[state] || states['connecting'];
        indicator.querySelector('span').textContent = status.text;
        indicator.style.background = status.color;
    }
    
    // Get connection stats
    async getConnectionStats() {
        if (!this.peerConnection) return null;
        
        const stats = await this.peerConnection.getStats();
        const report = {};
        
        stats.forEach(stat => {
            if (stat.type === 'inbound-rtp' && stat.mediaType === 'video') {
                report.bytesReceived = stat.bytesReceived;
                report.packetsLost = stat.packetsLost;
            }
        });
        
        return report;
    }
}

// Export WebRTC Manager
window.WebRTCManager = WebRTCManager;
