import React, { useState, useEffect, useRef } from 'react';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';
import VideoCall from './components/VideoCall';
import ContactPicker from './components/ContactPicker';
import CallHistoryList from './components/CallHistoryList';
import PremiumPricing from './components/PremiumPricing';
import VerifyAccount from './components/VerifyAccount';
import GroupCreator from './components/GroupCreator';
import Settings from './components/Settings';
import InviteModal from './components/InviteModal';
import GossipZone from './components/GossipZone';
import AdminPortal from './components/AdminPortal';
import ReceiptLog from './components/ReceiptLog';
import { MOCK_CHATS, ICONS, CURRENT_USER } from './constants';
import { Chat, User, AccessibilitySettings } from './types';
import { speak } from './utils/accessibility';

const THEMES = {
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  }
};

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState<'logo' | 'football' | 'done'>('logo');
  const [isRed] = useState(() => Math.random() > 0.5);

  const ballFilter = isRed 
    ? 'sepia(1) saturate(20) hue-rotate(320deg)' 
    : 'sepia(1) saturate(20) hue-rotate(180deg)';
    
  const ballShadow = isRed
    ? 'drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]'
    : 'drop-shadow-[0_0_20px_rgba(37,99,235,0.8)]';

  const textColorClass = isRed ? 'text-red-600' : 'text-blue-600';

  useEffect(() => {
    const timer1 = setTimeout(() => { setStage('football'); }, 15000);
    const timer2 = setTimeout(() => { onComplete(); }, 30000); 
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:40px_40px]" />
      {stage === 'logo' && (
        <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700">
           <div className={`w-32 h-32 bg-white rounded-3xl flex items-center justify-center shadow-[0_0_60px_rgba(255,255,255,0.2)] rotate-3 animate-pulse ${isRed ? 'shadow-red-500/50' : 'shadow-blue-500/50'}`}>
              <span className={`font-racing text-6xl font-black italic tracking-tighter ${isRed ? 'text-primary-700' : 'text-blue-600'}`}>FC</span>
           </div>
           <h1 className="mt-8 text-white font-racing text-2xl italic tracking-[0.5em] animate-pulse">ZONE</h1>
        </div>
      )}
      {stage === 'football' && (
        <div className="absolute inset-0 flex items-center">
          <div className="absolute top-16 w-full text-center z-20 px-4">
             <h2 className={`text-3xl md:text-6xl font-racing font-black italic ${textColorClass} tracking-tighter drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] animate-[pulse_3s_ease-in-out_infinite]`}>
                FAST & FURIOUS CHAT ZONE
             </h2>
          </div>
          <div className="w-full h-40 relative">
             <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 blur-sm" />
             <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-white/5 blur-sm" />
             <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-white/5 blur-sm" />
             <img 
               src="https://img.icons8.com/emoji/96/soccer-ball-emoji.png" 
               alt="Football"
               style={{ filter: ballFilter }}
               className={`w-24 h-24 absolute top-1/2 -mt-12 animate-shuttle ${ballShadow}`}
             />
          </div>
        </div>
      )}
    </div>
  );
};

const LinkDeviceModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [tab, setTab] = useState<'show' | 'scan'>('show');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (tab === 'scan') {
      const startCamera = async () => {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          setStream(mediaStream);
          if (videoRef.current) { videoRef.current.srcObject = mediaStream; }
        } catch (err) {
          console.error("Scanner camera error:", err);
          alert("Camera access denied. Cannot use barcode scanner.");
          setTab('show');
        }
      };
      startCamera();
    } else {
      stream?.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    return () => stream?.getTracks().forEach(track => track.stop());
  }, [tab]);

  const handleScanSimulation = () => {
    alert("TRANSMISSION INTERCEPTED: Device linked successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in zoom-in-95">
      <div className="bg-white rounded-[32px] overflow-hidden max-w-sm w-full shadow-2xl relative border border-slate-200">
        <div className="bg-slate-900 p-6 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-blue-600 to-red-600" />
          <h2 className="text-xl font-racing font-black italic tracking-tighter">DEVICE SYNC</h2>
          <div className="flex bg-white/10 p-1 rounded-xl mt-4">
            <button onClick={() => setTab('show')} className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${tab === 'show' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}>My QR</button>
            <button onClick={() => setTab('scan')} className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${tab === 'scan' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}>Scan Barcode</button>
          </div>
        </div>
        <div className="p-8">
          {tab === 'show' ? (
            <div className="text-center animate-in fade-in duration-300">
              <p className="text-xs text-slate-500 mb-6 font-medium">Scan this code on another device to link your garage account.</p>
              <div className="w-48 h-48 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center mb-6 border-4 border-slate-900 relative">
                <ICONS.QrCode />
                <div className="absolute inset-0 border-t-2 border-primary-500 animate-[scan_2s_linear_infinite] bg-gradient-to-b from-primary-500/20 to-transparent" />
              </div>
            </div>
          ) : (
            <div className="text-center animate-in fade-in duration-300">
              <p className="text-xs text-slate-500 mb-6 font-medium">Point your camera at a barcode or QR code.</p>
              <div className="w-full aspect-square bg-black rounded-2xl border-4 border-slate-900 relative overflow-hidden flex items-center justify-center">
                 <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover grayscale opacity-60" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-40 h-40 border-2 border-primary-500 rounded-2xl relative shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                       <div className="absolute inset-x-0 h-0.5 bg-primary-500 animate-[scan_1.5s_ease-in-out_infinite]" />
                    </div>
                    <button onClick={handleScanSimulation} className="mt-6 px-6 py-2 bg-primary-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-primary-800 transition-all z-10">Capture Data</button>
                 </div>
              </div>
            </div>
          )}
          <button onClick={onClose} className="w-full mt-4 text-slate-400 font-bold uppercase tracking-widest text-[10px] hover:text-slate-600 p-2 rounded-xl transition-all">Cancel Transmission</button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chats');
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [isContactPickerOpen, setIsContactPickerOpen] = useState(false);
  const [isGroupCreatorOpen, setIsGroupCreatorOpen] = useState(false);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isLinkDeviceOpen, setIsLinkDeviceOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isReceiptLogOpen, setIsReceiptLogOpen] = useState(false);
  const [theme, setTheme] = useState<'red' | 'blue'>('red');
  const [isLocationSharing, setIsLocationSharing] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    enabled: false,
    gender: 'female',
    fontMode: 'inter'
  });

  const activeChat = chats.find(c => c.id === selectedChatId)?.name || 'Unknown';

  useEffect(() => {
    const root = document.documentElement;
    const colors = THEMES[theme];
    Object.entries(colors).forEach(([shade, value]) => {
      root.style.setProperty(`--primary-${shade}`, value as string);
    });
  }, [theme]);

  const markChatAsUnread = (id: string) => {
    setChats(prev => prev.map(chat => chat.id === id ? { ...chat, unreadCount: (chat.unreadCount || 0) + 1 } : chat));
  };

  const handleAddContact = (user: User) => {
    const existing = chats.find(c => c.id === user.id);
    if (existing) { setSelectedChatId(user.id); setActiveTab('chats'); setIsContactPickerOpen(false); return; }
    const newChat: Chat = {
      id: user.id, name: user.name, avatar: user.avatar, lastMessage: 'Starting engine...', lastMessageTime: new Date(), type: 'direct', unreadCount: 0, online: user.isOnline
    };
    setChats([newChat, ...chats]); setSelectedChatId(user.id); setActiveTab('chats'); setIsContactPickerOpen(false);
  };

  const handleCreateGroup = (name: string, members: User[]) => {
    const newChat: Chat = {
      id: `group-${Date.now()}`, name: name, avatar: `https://picsum.photos/seed/${name}/200/200`, lastMessage: `Crew assembled.`, lastMessageTime: new Date(), type: 'group', unreadCount: 0, online: true
    };
    setChats([newChat, ...chats]); setSelectedChatId(newChat.id); setIsGroupCreatorOpen(false);
  };

  const toggleTheme = () => setTheme(prev => prev === 'red' ? 'blue' : 'red');

  if (loading) return <SplashScreen onComplete={() => setLoading(false)} />;

  const globalFontClass = accessibility.fontMode === 'racing' ? 'font-racing' : 'font-inter';

  return (
    <div className={`flex flex-col h-screen w-full bg-white overflow-hidden select-none relative animate-in fade-in duration-1000 ${globalFontClass}`} onClick={() => setIsMoreMenuOpen(false)}>
      
      {/* Top Header */}
      <header className="h-16 menu-gradient flex items-center justify-between px-6 shrink-0 z-50 shadow-lg relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg transform rotate-2">
            <span className="font-racing text-primary-800 text-lg font-black italic">FC</span>
          </div>
          <h1 className="text-white font-racing font-black italic text-lg tracking-tighter hidden sm:block">FC ZONE</h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => {
              setIsTracking(!isTracking);
              speak(isTracking ? "Satellite tracking offline" : "Global tracking engaged", accessibility);
            }}
            className={`p-2 rounded-xl transition-all flex items-center gap-2 group ${isTracking ? 'text-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'text-white/90 hover:bg-white/10'}`}
            title="Global Satellite Tracking"
          >
            <div className={isTracking ? 'animate-pulse' : ''}><ICONS.Crosshair /></div>
            <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">Track</span>
          </button>

          <button onClick={() => { toggleTheme(); speak(`Theme toggled`, accessibility); }} className="p-2 text-white/90 hover:bg-white/10 rounded-xl transition-all" title="Toggle Theme"><ICONS.Paint /></button>
          <button onClick={() => setIsInviteModalOpen(true)} className="p-2 text-white/90 hover:bg-white/10 rounded-xl transition-all flex items-center gap-2 group"><ICONS.UserPlus /><span className="text-[10px] font-black uppercase tracking-widest hidden md:block">Recruit</span></button>
          <button onClick={() => setIsPremiumOpen(true)} className="p-2 text-amber-400 hover:bg-white/10 rounded-xl transition-all flex items-center gap-2"><ICONS.Nitro /><span className="text-[10px] font-black uppercase tracking-widest hidden md:block">Get Nitro</span></button>
          <button onClick={() => setIsGroupCreatorOpen(true)} className="p-2 text-white/80 hover:bg-white/10 rounded-xl transition-all"><ICONS.Plus /></button>

          <div className="relative">
            <button onClick={(e) => { e.stopPropagation(); setIsMoreMenuOpen(!isMoreMenuOpen); }} className="p-2 text-white/60 hover:text-white transition-all rounded-xl hover:bg-white/10"><ICONS.More /></button>
            {isMoreMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[100] animate-in zoom-in-95 origin-top-right">
                <div className="p-2 space-y-1">
                  <button onClick={() => setIsLinkDeviceOpen(true)} className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 transition-colors group">
                    <span className="text-slate-400 group-hover:text-primary-600"><ICONS.Device /></span>
                    <div><span className="block text-xs font-bold text-slate-700">Link Device</span><span className="block text-[9px] text-slate-400">Sync web & mobile</span></div>
                  </button>
                  <button onClick={() => setIsSettingsModalOpen(true)} className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 transition-colors group"><span className="text-slate-400 group-hover:text-slate-600"><ICONS.Settings /></span><span className="text-xs font-bold text-slate-700">Settings</span></button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <div className={`flex flex-1 h-full transition-all duration-300 ${selectedChatId ? 'flex-row' : 'flex-col sm:flex-row'}`}>
          <div className={`${selectedChatId ? 'hidden md:block' : 'block'} w-full md:w-[380px] h-full`}>
            {activeTab === 'chats' || activeTab === 'community' ? (
              <ChatList 
                chats={chats} selectedChatId={selectedChatId} setSelectedChatId={setSelectedChatId} 
                filter={activeTab === 'community' ? 'group' : 'chats'} onOpenAddContact={() => setIsContactPickerOpen(true)} onOpenCreateGroup={() => setIsGroupCreatorOpen(true)} onOpenGossip={() => setActiveTab('gossip')} onOpenReceipts={() => setIsReceiptLogOpen(true)} accessibility={accessibility} isLocationSharingEnabled={isLocationSharing} onToggleLocationSharing={() => setIsLocationSharing(!isLocationSharing)}
              />
            ) : activeTab === 'calls' ? <CallHistoryList /> : activeTab === 'gossip' ? <GossipZone /> : null}
          </div>
          <div className={`flex-1 h-full ${!selectedChatId || activeTab === 'gossip' ? 'hidden md:flex' : 'flex'} flex-col bg-slate-100`}>
             {activeTab === 'gossip' ? <GossipZone /> : (
                <ChatWindow chats={chats} chatId={selectedChatId} currentUser={currentUser} onStartCall={() => setIsVideoCallActive(true)} onBack={() => setSelectedChatId(null)} accessibility={accessibility} />
             )}
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="h-20 bg-white/95 backdrop-blur-lg border-t border-slate-200 flex items-center justify-around px-4 shrink-0 z-50">
        <button onClick={() => { setActiveTab('chats'); setSelectedChatId(null); }} className={`flex flex-col items-center gap-1 transition-all group ${activeTab === 'chats' ? 'text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}>
          <div className={`p-2 rounded-2xl transition-all ${activeTab === 'chats' ? 'bg-primary-50' : 'group-hover:bg-slate-50'}`}><ICONS.Send /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Chats</span>
        </button>
        <button onClick={() => { setActiveTab('community'); setSelectedChatId(null); }} className={`flex flex-col items-center gap-1 transition-all group ${activeTab === 'community' ? 'text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}>
          <div className={`p-2 rounded-2xl transition-all ${activeTab === 'community' ? 'bg-primary-50' : 'group-hover:bg-slate-50'}`}><ICONS.Users /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Crew</span>
        </button>
        <button onClick={() => { setActiveTab('gossip'); setSelectedChatId(null); }} className={`flex flex-col items-center gap-1 transition-all group ${activeTab === 'gossip' ? 'text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}>
          <div className={`p-2 rounded-2xl transition-all ${activeTab === 'gossip' ? 'bg-primary-50' : 'group-hover:bg-slate-50'}`}><ICONS.Flame /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Buzz</span>
        </button>
        <button onClick={() => { setActiveTab('calls'); setSelectedChatId(null); }} className={`flex flex-col items-center gap-1 transition-all group ${activeTab === 'calls' ? 'text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}>
          <div className={`p-2 rounded-2xl transition-all ${activeTab === 'calls' ? 'bg-primary-50' : 'group-hover:bg-slate-50'}`}><ICONS.Call /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Calls</span>
        </button>
        <button onClick={() => setIsSettingsModalOpen(true)} className="flex flex-col items-center gap-1 transition-all group text-slate-400 hover:text-slate-600">
          <div className="p-2 rounded-2xl transition-all group-hover:bg-slate-50"><ICONS.Settings /></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Settings</span>
        </button>
      </footer>

      {isVideoCallActive && <VideoCall contactName={activeChat} onClose={() => setIsVideoCallActive(false)} />}
      {isContactPickerOpen && <ContactPicker onSelect={handleAddContact} onClose={() => setIsContactPickerOpen(false)} />}
      {isGroupCreatorOpen && <GroupCreator onClose={() => setIsGroupCreatorOpen(false)} onCreate={handleCreateGroup} />}
      {isPremiumOpen && <PremiumPricing onClose={() => setIsPremiumOpen(false)} />}
      {isInviteModalOpen && <InviteModal onClose={() => setIsInviteModalOpen(false)} />}
      {isSettingsModalOpen && <Settings onClose={() => setIsSettingsModalOpen(false)} onOpenPremium={() => setIsPremiumOpen(true)} onOpenVerify={() => setIsVerifyOpen(true)} onOpenAdmin={() => setIsAdminPortalOpen(true)} isVerified={isVerified} accessibility={accessibility} setAccessibility={setAccessibility} currentUser={currentUser} onUpdateUser={setCurrentUser} />}
      {isAdminPortalOpen && <AdminPortal onClose={() => setIsAdminPortalOpen(false)} />}
      {isVerifyOpen && <VerifyAccount onClose={() => setIsVerifyOpen(false)} onVerified={() => setIsVerified(true)} />}
      {isReceiptLogOpen && <ReceiptLog onClose={() => setIsReceiptLogOpen(false)} />}
      {isLinkDeviceOpen && <LinkDeviceModal onClose={() => setIsLinkDeviceOpen(false)} />}
    </div>
  );
};

export default App;