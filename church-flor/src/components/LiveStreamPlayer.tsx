'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import {
  WifiOff,
  Loader2,
  Volume2,
  VolumeX,
  Maximize2,
  Signal,
  RefreshCw,
} from 'lucide-react';

type StreamState = 'idle' | 'connecting' | 'live' | 'offline' | 'error';

const WHEP_ENDPOINT = process.env.NEXT_PUBLIC_WHEP_ENDPOINT ?? '';

/**
 * LiveStreamPlayer
 * 
 * Implements the WHEP (WebRTC-HTTP Egress Protocol) standard for receiving
 * a low-latency WebRTC live stream. Compatible with:
 *  - Cloudflare Stream Live (whep endpoint in dashboard)
 *  - Wowza Streaming Engine (wowza-webrtc-play endpoint)
 *  - Nimble Streamer (open source, self-hosted)
 *  - Millicast
 * 
 * Stream broadcaster sends via WHIP (e.g. OBS 30+ with WHIP output).
 * Configure NEXT_PUBLIC_WHEP_ENDPOINT in your .env.local with the WHEP URL.
 */
export default function LiveStreamPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const [streamState, setStreamState] = useState<StreamState>('idle');
  const [isMuted, setIsMuted] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const viewerIdRef = useRef<string>('');
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Register viewer on mount, send heartbeats, deregister on unmount
  useEffect(() => {
    const vid = `viewer-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    viewerIdRef.current = vid;

    // Try to get coarse location from free IP geo API
    fetch('https://ip-api.com/json/?fields=country,city')
      .then((r) => r.json())
      .then((geo) => {
        fetch('/api/live-stats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'join', viewerId: vid, country: geo.country ?? 'Unknown', city: geo.city ?? '' }),
        }).catch(() => {});
      })
      .catch(() => {
        fetch('/api/live-stats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'join', viewerId: vid, country: 'Unknown', city: '' }),
        }).catch(() => {});
      });

    // Heartbeat every 20s
    heartbeatRef.current = setInterval(() => {
      fetch('/api/live-stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'heartbeat', viewerId: vid }),
      }).catch(() => {});
    }, 20_000);

    return () => {
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      navigator.sendBeacon
        ? navigator.sendBeacon('/api/live-stats', JSON.stringify({ action: 'leave', viewerId: vid }))
        : fetch('/api/live-stats', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'leave', viewerId: vid }),
            keepalive: true,
          }).catch(() => {});
    };
  }, []);

  const cleanup = useCallback(() => {
    if (pcRef.current) {
      pcRef.current.ontrack = null;
      pcRef.current.onconnectionstatechange = null;
      pcRef.current.close();
      pcRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const connect = useCallback(async () => {
    cleanup();

    if (!WHEP_ENDPOINT) {
      setStreamState('offline');
      return;
    }

    setStreamState('connecting');
    setErrorMsg('');

    try {
      const pc = new RTCPeerConnection({
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
      });
      pcRef.current = pc;

      // Subscribe to receive both tracks (recvonly)
      pc.addTransceiver('video', { direction: 'recvonly' });
      pc.addTransceiver('audio', { direction: 'recvonly' });

      pc.ontrack = (event) => {
        if (videoRef.current && event.streams[0]) {
          videoRef.current.srcObject = event.streams[0];
        }
      };

      pc.onconnectionstatechange = () => {
        switch (pc.connectionState) {
          case 'connected':
            setStreamState('live');
            break;
          case 'disconnected':
          case 'failed':
            setStreamState('offline');
            break;
          default:
            break;
        }
      };

      // WHEP: POST the SDP offer, receive SDP answer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const res = await fetch(WHEP_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/sdp',
          Accept: 'application/sdp',
        },
        body: pc.localDescription?.sdp,
      });

      if (res.status === 404 || res.status === 503) {
        setStreamState('offline');
        cleanup();
        return;
      }

      if (!res.ok) {
        throw new Error(`WHEP server error: HTTP ${res.status}`);
      }

      const answerSdp = await res.text();
      await pc.setRemoteDescription({ type: 'answer', sdp: answerSdp });

      // Optional: handle ICE trickle via Link headers (advanced, most servers don't need it)
    } catch (err: unknown) {
      console.error('[WebRTC]', err);
      setStreamState('error');
      setErrorMsg(err instanceof Error ? err.message : 'Failed to connect to stream');
    }
  }, [cleanup]);

  useEffect(() => {
    connect();
    return cleanup;
  }, [connect, cleanup]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const requestFullscreen = () => {
    videoRef.current?.requestFullscreen?.();
  };

  return (
    <div className="relative aspect-video bg-navy-950 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Video — always rendered; opacity controlled by state */}
      <video
        ref={videoRef}
        autoPlay
        muted={isMuted}
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          streamState === 'live' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Overlay: Connecting */}
      {streamState === 'connecting' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
          <Loader2 className="w-12 h-12 animate-spin text-gold-400" />
          <div className="text-center">
            <p className="font-semibold text-lg">Connecting to live stream…</p>
            <p className="text-white/50 text-sm mt-1">Establishing WebRTC connection</p>
          </div>
        </div>
      )}

      {/* Overlay: Offline / Idle */}
      {(streamState === 'offline' || streamState === 'idle') && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-white px-6">
          <div className="bg-white/10 p-5 rounded-full">
            <WifiOff className="w-10 h-10 text-gray-400" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-xl">Stream is Offline</p>
            <p className="text-white/50 mt-1 text-sm">Live every Sunday at 9:00 AM</p>
          </div>
          {!WHEP_ENDPOINT && (
            <p className="text-xs text-white/30 text-center max-w-xs">
              Set{' '}
              <code className="text-gold-400 font-mono">NEXT_PUBLIC_WHEP_ENDPOINT</code> in{' '}
              <code className="text-gold-400 font-mono">.env.local</code> to enable live streaming.
            </p>
          )}
          <button
            onClick={connect}
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </button>
        </div>
      )}

      {/* Overlay: Error */}
      {streamState === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-white px-6">
          <div className="bg-red-500/20 p-5 rounded-full">
            <WifiOff className="w-10 h-10 text-red-400" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-xl text-red-300">Connection Error</p>
            <p className="text-white/50 text-sm mt-1 max-w-xs">{errorMsg}</p>
          </div>
          <button
            onClick={connect}
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      )}

      {/* Live controls overlay */}
      {streamState === 'live' && (
        <>
          {/* LIVE badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/90 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
          {/* WebRTC badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
            <Signal className="w-3.5 h-3.5 text-green-400" />
            WebRTC · Ultra-low latency
          </div>
          {/* Bottom controls */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={requestFullscreen}
              className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
