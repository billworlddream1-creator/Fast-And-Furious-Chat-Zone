import React, { useEffect, useRef, useState } from 'react';
import { ICONS } from '../constants';

interface VideoCallProps {
  onClose: () => void;
  contactName: string;
}

const FILTERS = [
  { name: 'Normal', class: '' },
  { name: 'Cyber', class: 'hue-rotate-180 contrast-125 saturate-200' },
  { name: 'Sepia', class: 'sepia contrast-110' },
  { name: 'B&W', class: 'grayscale contrast-125' },
  { name: 'Night', class: 'brightness-150 contrast-125 hue-rotate-30 bg-green-900/20 mix-blend-hard-light' },
  { name: 'VHS', class: 'contrast-150 saturate-150 brightness-110' },
  { name: 'Thermal', class: 'invert hue-rotate-180 saturate-200 contrast-150' },
  { name: 'Matrix', class: 'brightness-50 contrast-200 saturate-0 sepia hue-rotate-60' },
];

const VideoCall: React.FC<VideoCallProps> = ({ onClose, contactName }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const screenRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [isPiP, setIsPiP] = useState(false);
  const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
  const [showFilters, setShowFilters] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [trackingMode, setTrackingMode] = useState<'local' | 'global'>('local');
  
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  // Decorative Speed/HUD state
  const [speed, setSpeed] = useState(0);
  useEffect(() => {
    if (isPiP) {
      const interval = setInterval(() => {
        setSpeed(Math.floor(180 + Math.random() * 40));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPiP]);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    }
    setupCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
      screenStream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const togglePiP = () => setIsPiP(!isPiP);

  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        const mediaStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        setScreenStream(mediaStream);
        setIsScreenSharing(true);
        if (screenRef.current) {
          screenRef.current.srcObject = mediaStream;
        }
        mediaStream.getVideoTracks()[0].onended = () => {
          setIsScreenSharing(false);
          setScreenStream(null);
        };
      } catch (err) {
        console.error("Screen share error:", err);
      }
    } else {
      screenStream?.getTracks().forEach(track => track.stop());
      setScreenStream(null);
      setIsScreenSharing(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.filter = getComputedStyle(video).filter;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `FCZone-Snap-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
      }
    }
  };

  const toggleCamera = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsCameraOff(!videoTrack.enabled);
    }
  };

  const toggleMic = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMicMuted(!audioTrack.enabled);
    }
  };

  const containerClass = isPiP 
    ? "fixed bottom-6 right-6 w-96 h-60 z-[100] rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden border-4 border-primary-600/30 bg-slate-900 animate-in slide-in-from-bottom-20 duration-500 scale-110 sm:scale-100"
    : "fixed inset-0 z-50 bg-slate-900 flex items-center justify-center overflow-hidden animate-in fade-in duration-300";

  return (
    <div className={containerClass}>
      <canvas ref={canvasRef} className="hidden" />

      {/* Main Content Area */}
      <div className={`absolute inset-0 ${isPiP ? 'z-0' : ''}`}>
        {isScreenSharing ? (
          <div className="w-full h-full bg-black flex items-center justify-center relative">
            <video ref={screenRef} autoPlay playsInline className="w-full h-full object-contain" />
            <div className={`absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white font-black px-4 py-1.5 rounded-full uppercase tracking-widest animate-pulse z-10 shadow-lg ${isPiP ? 'text-[6px] top-2' : 'text-[10px]'}`}>
              {isPiP ? 'REC' : 'Sharing Engine Output'}
            </div>
          </div>
        ) : (
          <img 
            src="https://picsum.photos/id/10/1920/1080" 
            className="w-full h-full object-cover opacity-60 filter blur-[1px]" 
            alt="Remote Participant"
          />
        )}
        
        {!isPiP && <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-transparent to-black/60" />}
        
        {/* Tracking Overlay */}
        {!isPiP && (
          <div className="absolute top-0 inset-x-0 h-full pointer-events-none overflow-hidden opacity-30">
             {trackingMode === 'global' ? (
                <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,255,0.2),transparent_70%)] animate-pulse" />
             ) : (
                <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,0,0.1),transparent_50%)]" />
             )}
             <div className="absolute inset-x-0 h-0.5 bg-red-500 animate-[scan_3s_linear_infinite] shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
          </div>
        )}

        {/* PiP HUD Overlay - ENHANCED */}
        {isPiP && (
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
             <div className="absolute inset-0 border-[20px] border-slate-950/20" />
             {/* Left Gauges */}
             <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                   <span className="text-[10px] text-white font-racing font-black tracking-tighter italic drop-shadow-lg">{contactName}</span>
                </div>
                <div className="h-0.5 w-16 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-red-500 w-3/4 animate-pulse" />
                </div>
                <span className="text-[6px] text-red-500 font-black tracking-widest uppercase">Signal High</span>
             </div>

             {/* Right Gauges (Speedometer) */}
             <div className="absolute bottom-4 right-4 text-right">
                <div className="flex items-baseline justify-end gap-1">
                   <span className="text-3xl font-racing font-black italic text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{speed}</span>
                   <span className="text-[10px] text-red-500 font-black italic uppercase">MPH</span>
                </div>
                <div className="flex gap-0.5 mt-1 justify-end">
                   {[...Array(10)].map((_, i) => (
                      <div key={i} className={`w-1 h-3 rounded-sm ${i < (speed-170)/5 ? 'bg-primary-600' : 'bg-white/10'}`} />
                   ))}
                </div>
             </div>

             {/* Fuel Gauge (Bottom Left) */}
             <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2">
                   <ICONS.Nitro />
                   <div className="w-24 h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-red-600 to-amber-500 w-[85%] animate-pulse" />
                   </div>
                </div>
             </div>
             
             {/* Scanning line for PiP */}
             <div className="absolute inset-x-0 h-0.5 bg-primary-500/20 shadow-[0_0_10px_rgba(220,38,38,0.4)] animate-[scan_4s_linear_infinite]" />
          </div>
        )}
      </div>

      {/* Local Video Thumbnail (Mini) */}
      <div className={`
        absolute transition-all duration-300 overflow-hidden border-2 shadow-2xl z-20 bg-black
        ${isCameraOff ? 'border-slate-700' : 'border-red-600'}
        ${isPiP 
            ? 'top-4 right-4 w-20 h-28 rounded-2xl opacity-80 border-white/20' 
            : 'top-8 right-8 w-48 h-72 rounded-3xl hover:scale-105 active:scale-95 group'}
      `}>
        {isCameraOff ? (
          <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-600">
            <ICONS.X />
          </div>
        ) : (
          <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className={`w-full h-full object-cover mirror transition-all duration-300 ${activeFilter.class}`} 
          />
        )}
      </div>

      {/* Full Screen Call Info (Center) - Hidden in PiP */}
      {!isPiP && (
        <div className="relative z-10 text-center animate-in fade-in zoom-in duration-700 pointer-events-none px-4">
            <div className="mb-6 relative inline-block">
              <div className="absolute -inset-4 bg-red-600/20 rounded-full animate-ping duration-1000" />
              <img src="https://picsum.photos/id/10/200/200" className="w-40 h-40 rounded-full mx-auto border-4 border-white/20 p-1 shadow-2xl relative z-10 object-cover" />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-10 h-10 rounded-full border-4 border-slate-950 flex items-center justify-center z-20 shadow-lg">
                  <div className="w-2.5 h-2.5 bg-white rounded-full animate-ping" />
              </div>
            </div>
            <h2 className="text-6xl font-racing font-black italic text-white mb-3 tracking-tighter drop-shadow-2xl">
              {contactName}
            </h2>
            <div className="flex items-center justify-center gap-3">
              <span className="text-[11px] font-black text-red-500 uppercase tracking-[0.4em] bg-red-900/40 backdrop-blur-md px-6 py-2.5 rounded-full border border-red-500/30 shadow-xl flex items-center gap-3">
                  <ICONS.Shield /> Transmission Secure • Nitro 100%
              </span>
            </div>
        </div>
      )}

      {/* Enhanced PiP Floating Controls */}
      {isPiP && (
        <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-2 z-50 animate-in slide-in-from-left-4 duration-500 pointer-events-auto">
           <button onClick={toggleMic} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-xl ${isMicMuted ? 'bg-red-600 text-white' : 'bg-black/60 text-white backdrop-blur-md border border-white/10 hover:bg-slate-800'}`}>
              <div className="scale-75"><ICONS.Mic /></div>
           </button>
           <button onClick={() => onClose()} className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors shadow-xl">
              <div className="scale-75 rotate-[135deg]"><ICONS.Call /></div>
           </button>
           <button onClick={togglePiP} className="w-10 h-10 rounded-xl bg-primary-700 text-white backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-primary-800 transition-all shadow-xl">
              <div className="scale-75"><ICONS.Maximize /></div>
           </button>
        </div>
      )}

      {/* Main Call Controls (Full Screen) */}
      {!isPiP && (
        <div className="absolute left-0 right-0 flex justify-center items-center bottom-12 gap-6 z-40 animate-in slide-in-from-bottom-5">
          <button onClick={toggleMic} className={`w-16 h-16 transition-all backdrop-blur-md border shadow-xl flex items-center justify-center rounded-2xl border-white/10 ${isMicMuted ? 'bg-red-600 text-white border-red-500' : 'bg-white/10 hover:bg-white/20 text-white'}`} title={isMicMuted ? "Unmute" : "Mute"}>
             <ICONS.Mic />
          </button>
          <button onClick={toggleCamera} className={`w-16 h-16 transition-all backdrop-blur-md border shadow-xl flex items-center justify-center rounded-2xl border-white/10 ${isCameraOff ? 'bg-red-600 text-white border-red-500' : 'bg-white/10 hover:bg-white/20 text-white'}`} title={isCameraOff ? "Camera On" : "Camera Off"}>
             {isCameraOff ? <ICONS.X /> : <ICONS.Camera />}
          </button>
          <button onClick={() => setShowEndConfirm(true)} className="w-24 h-24 bg-red-700 hover:bg-red-800 text-white rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] transition-all transform hover:scale-110 active:scale-95 border-4 border-white/10">
            <div className="transform rotate-[135deg]"><ICONS.Call /></div>
          </button>
          <button onClick={toggleScreenShare} className={`w-16 h-16 transition-all backdrop-blur-md border shadow-xl flex items-center justify-center rounded-2xl border-white/10 ${isScreenSharing ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`} title={isScreenSharing ? "Stop Sharing" : "Share Engine Screen"}>
             <ICONS.External />
          </button>
          <button onClick={() => setShowFilters(!showFilters)} className={`w-16 h-16 transition-all backdrop-blur-md border shadow-xl flex items-center justify-center rounded-2xl border-white/10 ${showFilters ? 'bg-primary-600 border-primary-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`} title="Visual Filters">
             <ICONS.Paint />
          </button>
          <button onClick={togglePiP} className="w-16 h-16 bg-white/10 hover:bg-white/20 text-white rounded-2xl flex items-center justify-center transition-all backdrop-blur-md border border-white/10 shadow-xl" title="Collapse to PiP">
             <ICONS.Ghost />
          </button>
        </div>
      )}

      {/* Modals & Overlays */}
      {showEndConfirm && (
        <div className="absolute inset-0 z-[60] bg-black/90 flex items-center justify-center animate-in fade-in duration-300 backdrop-blur-xl">
          <div className="bg-slate-900 border border-white/10 p-10 rounded-[40px] max-w-sm w-full text-center mx-4 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-600 to-transparent" />
            <div className="w-20 h-20 bg-red-600/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
               <div className="text-red-600 scale-150 transform rotate-[135deg]"><ICONS.Call /></div>
            </div>
            <h3 className="text-white text-3xl font-racing font-black italic mb-3 tracking-wide">CUT THE LINE?</h3>
            <p className="text-slate-400 text-xs font-bold mb-10 leading-relaxed px-4">Proceeding will abort mission with {contactName}.</p>
            <div className="flex gap-4">
              <button onClick={() => setShowEndConfirm(false)} className="flex-1 py-4 bg-slate-800 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-700 transition-all border border-white/5">Hold On</button>
              <button onClick={() => { setShowEndConfirm(false); onClose(); }} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.4)]">Abort</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .mirror { transform: scaleX(-1); }
      `}</style>
    </div>
  );
};

export default VideoCall;