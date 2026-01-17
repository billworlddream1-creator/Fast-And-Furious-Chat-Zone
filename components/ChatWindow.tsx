import React, { useState, useEffect, useRef } from 'react';
import { ICONS, AVAILABLE_CONTACTS } from '../constants';
import { Chat, Message, User, AccessibilitySettings, Reaction } from '../types';
import { getGeminiResponse, translateText } from '../services/geminiService';
import { encryptMessage, decryptMessage } from '../utils/encryption';
import { speak } from '../utils/accessibility';

interface RacingCar {
  id: number;
  emoji: string;
  top: string;
  animationClass: string;
  filter: string;
}

const NITRO_GRADIENTS = [
  'bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600',
  'bg-gradient-to-r from-red-600 via-orange-600 to-red-700',
  'bg-gradient-to-r from-fuchsia-600 via-purple-600 to-fuchsia-700',
  'bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700',
  'bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600',
  'bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-600',
  'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600',
  'bg-gradient-to-r from-orange-400 via-red-500 to-orange-600'
];

const RANDOM_PLACEHOLDERS = [
  "What is in your mind?",
  "Lets speed...",
  "Start your messaging...",
  "Lets cruise...",
  "Chat me up...",
  "Lets chat...",
  "Shift gears and type...",
  "Ignite the conversation...",
  "Ready to roll?",
  "Inject payload..."
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ru', name: 'Russian' },
  { code: 'it', name: 'Italian' }
];

const ForwardModal: React.FC<{ message: Message | null, onClose: () => void, onForward: (contactId: string) => void }> = ({ message, onClose, onForward }) => {
  if (!message) return null;
  const displayText = message.isEncrypted ? decryptMessage(message.text) : message.text;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl border border-primary-900/50">
        <div className="menu-gradient p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-all">
            <ICONS.X />
          </button>
          <h2 className="text-xl font-racing font-black italic tracking-tighter">DATA RELAY</h2>
          <p className="text-primary-400 text-[10px] font-black uppercase tracking-widest mt-1">Select recipient for transmission</p>
        </div>
        <div className="p-4 bg-slate-800/50 border-y border-white/5">
           <p className="text-white/60 text-[10px] italic truncate">"{displayText}"</p>
        </div>
        <div className="p-6 max-h-60 overflow-y-auto custom-scrollbar space-y-2">
          {AVAILABLE_CONTACTS.map(contact => (
            <button 
              key={contact.id} 
              onClick={() => onForward(contact.id)}
              className="w-full p-3 flex items-center gap-3 bg-slate-800 hover:bg-primary-900/30 rounded-2xl transition-all border border-white/5 group"
            >
              <img src={contact.avatar} className="w-10 h-10 rounded-xl object-cover" />
              <span className="text-white text-xs font-bold uppercase tracking-wide group-hover:text-primary-400">{contact.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const LanguagePicker: React.FC<{ onSelect: (lang: string) => void }> = ({ onSelect }) => (
  <div className="absolute bottom-full right-0 mb-4 w-48 bg-white rounded-[24px] p-2 shadow-2xl border border-slate-100 z-50 animate-in zoom-in-95 origin-bottom-right">
    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 p-2 border-b border-slate-50 mb-1">Target Language</p>
    {LANGUAGES.map(lang => (
      <button 
        key={lang.code} 
        onClick={() => onSelect(lang.name)}
        className="w-full text-left px-4 py-2 text-xs font-bold rounded-xl hover:bg-slate-50 text-slate-700 transition-colors"
      >
        {lang.name}
      </button>
    ))}
  </div>
);

const BackgroundPicker: React.FC<{ onSelect: (preset: any) => void, activeId: string }> = ({ onSelect, activeId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const initialPresets = [
    { id: 'carbon', name: 'Carbon Fiber', value: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', size: '10px 10px', color: '#0f172a' },
    { id: 'midnight', name: 'Midnight Run', url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop' },
    { id: 'neon', name: 'Neon Drift', url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop' },
    { id: 'garage', name: 'The Garage', url: 'https://images.unsplash.com/photo-1532974297617-c0f05fe48bff?q=80&w=1000&auto=format&fit=crop' },
  ];

  const [presets, setPresets] = useState(initialPresets);

  const handleSearch = () => {
    if (!searchTerm.trim()) { setPresets(initialPresets); return; }
    setIsSearching(true);
    setTimeout(() => {
      const results = [{ id: 'search-' + Date.now(), name: searchTerm, url: `https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000` }, ...initialPresets];
      setPresets(results); setIsSearching(false);
    }, 1000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          onSelect({ id: 'custom-' + Date.now(), name: 'Custom Upload', url: ev.target.result as string, value: '', size: '', color: '' });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const videoUrl = URL.createObjectURL(file);
      onSelect({ id: 'video-' + Date.now(), name: 'Live Engine', videoUrl, value: '', size: '', color: '' });
    }
  };

  return (
    <div className="absolute top-full right-0 mt-4 w-80 bg-white rounded-[32px] p-6 shadow-2xl border border-slate-100 z-[60] animate-in slide-in-from-top-2 origin-top-right" onClick={(e) => e.stopPropagation()}>
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tactical Skins</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-100 transition-colors"
            >
              <ICONS.Plus /> IMG
            </button>
            <button 
              onClick={() => videoInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-colors"
            >
              <ICONS.Video /> MOV
            </button>
          </div>
        </div>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleUpload} />
        <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={handleVideoUpload} />
      </div>
      <div className="flex gap-2 mb-4 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
        <input type="text" placeholder="Search internet skins..." className="flex-1 bg-transparent border-none outline-none text-[11px] font-bold px-3 text-slate-600" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} />
        <button onClick={handleSearch} className="p-2 bg-slate-200 text-slate-500 rounded-xl hover:bg-primary-600 hover:text-white transition-all">
          {isSearching ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <ICONS.Search />}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
        {presets.map((p) => (
          <button key={p.id} onClick={() => onSelect(p)} className={`aspect-video rounded-2xl overflow-hidden relative border-2 transition-all ${activeId === p.id ? 'border-primary-600 scale-95 shadow-lg shadow-primary-500/20' : 'border-slate-100 hover:border-slate-200'}`}>
            {p.url ? <img src={p.url} className="w-full h-full object-cover" alt="" /> : <div className="w-full h-full bg-slate-900 flex items-center justify-center font-bold text-white text-[8px] uppercase">{p.name}</div>}
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent" />
          </button>
        ))}
      </div>
    </div>
  );
};

const GifPicker: React.FC<{ onSelect: (url: string) => void }> = ({ onSelect }) => {
  const gifs = [
    'https://media.giphy.com/media/amg2hcfGDkKt4Q3DpF/giphy.gif',
    'https://media.giphy.com/media/Vp3qQ4aV6tJHa/giphy.gif',
    'https://media.giphy.com/media/3lZEwsAzZtFos/giphy.gif',
    'https://media.giphy.com/media/Vp3qQ4aV6tJHa/giphy.gif',
  ];

  return (
    <div className="absolute bottom-full left-0 mb-4 w-72 bg-slate-900 rounded-[32px] p-4 shadow-2xl border border-slate-700 z-50 animate-in slide-in-from-bottom-5">
      <div className="flex gap-2 mb-3 bg-slate-800 p-2 rounded-xl border border-white/5">
        <input 
          type="text" 
          placeholder="Search Internet GIFs..." 
          className="bg-transparent border-none outline-none text-[10px] font-bold text-white w-full"
        />
        <ICONS.Search />
      </div>
      <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar">
        {gifs.map((g, i) => (
          <button key={i} onClick={() => onSelect(g)} className="rounded-xl overflow-hidden hover:scale-105 transition-transform">
            <img src={g} alt="" className="w-full h-24 object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

const EmojiPicker: React.FC<{ onSelect: (emoji: string) => void }> = ({ onSelect }) => {
  const emojis = ['🏎️', '🚗', '🚓', '🔥', '💨', '🏁', '😎', '😤', '😱', '😈', '💀', '👍', '💪', '🙏', '✌️', '👊', '👋', '🫶', '☝️', '🗿', '💎', '💰', '🚨', '🏆', '🛠️', '⚙️', '🔋', '🛑', '⛽'];
  return (
    <div className="absolute bottom-full left-0 mb-4 w-72 bg-white rounded-[32px] p-4 shadow-2xl border border-slate-100 z-50 animate-in slide-in-from-bottom-5">
      <div className="grid grid-cols-6 gap-2 max-h-48 overflow-y-auto custom-scrollbar">
        {emojis.map(e => <button key={e} onClick={() => onSelect(e)} className="text-2xl hover:bg-slate-50 rounded-xl p-1.5 transition-transform hover:scale-125">{e}</button>)}
      </div>
    </div>
  );
};

const ReactionPicker: React.FC<{ onSelect: (emoji: string) => void }> = ({ onSelect }) => {
  const reactions = ['🔥', '🏁', '😎', '👍', '💪', '❤️'];
  return (
    <div className="absolute bottom-full left-0 mb-2 flex gap-1.5 bg-slate-900/90 backdrop-blur-xl p-2 rounded-2xl border border-white/10 shadow-2xl z-50 animate-in zoom-in-90">
      {reactions.map(emoji => (
        <button 
          key={emoji} 
          onClick={(e) => { e.stopPropagation(); onSelect(emoji); }}
          className="text-lg hover:scale-125 transition-transform p-1 hover:bg-white/10 rounded-lg"
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};

const TimerPicker: React.FC<{ onSelect: (val: number | null) => void, selected: number | null }> = ({ onSelect, selected }) => (
  <div className="absolute top-full right-0 mt-4 w-56 bg-white rounded-[24px] p-2 shadow-2xl border border-slate-100 z-50 animate-in slide-in-from-top-2 origin-top-right">
    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 p-2 border-b border-slate-50 mb-1">Burn Time (Self-Destruct)</p>
    {[
      { label: 'Timer Off', val: null },
      { label: '1 Minute', val: 60000 },
      { label: '24 Hours', val: 86400000 },
      { label: '1 Week', val: 604800000 },
      { label: '1 Month', val: 2592000000 },
    ].map((opt, i) => (
      <button key={i} onClick={() => onSelect(opt.val)} className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-xl transition-colors ${selected === opt.val ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50 text-slate-700'}`}>
        {opt.label}
      </button>
    ))}
  </div>
);

const NitroPicker: React.FC<{ onSelect: (text: string) => void, variants: Record<string, string> }> = ({ onSelect, variants }) => (
  <div className="absolute top-full right-0 mt-4 w-64 bg-slate-950 rounded-[32px] p-4 shadow-2xl border border-yellow-500/30 z-50 animate-in slide-in-from-top-2 origin-top-right">
    <p className="text-[10px] font-black text-white uppercase tracking-widest mb-3 px-2">Nitro Boosters</p>
    <div className="space-y-2">
      {Object.keys(variants).map(label => (
        <button key={label} onClick={() => onSelect(label)} className={`w-full p-3 rounded-xl ${variants[label]} text-white font-racing font-black italic text-[10px] border border-white/5 hover:scale-[1.02] transition-all uppercase text-center`}>
          {label}
        </button>
      ))}
    </div>
  </div>
);

interface ChatWindowProps {
  chats: Chat[];
  chatId: string | null;
  onStartCall: () => void;
  onBack: () => void;
  currentUser: User;
  accessibility: AccessibilitySettings;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chats, chatId, onStartCall, onBack, currentUser, accessibility }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLocalUserTyping, setIsLocalUserTyping] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'emoji' | 'gif' | 'nitro' | 'timer' | 'cockpit' | 'translate' | null>(null);
  const [reactionMsgId, setReactionMsgId] = useState<string | null>(null);
  const [secretTimer, setSecretTimer] = useState<number | null>(null);
  const [racingCars, setRacingCars] = useState<RacingCar[]>([]);
  const [chatBackground, setChatBackground] = useState({ id: 'carbon', value: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', size: '10px 10px', color: '#0f172a' });
  const [currentPlaceholder, setCurrentPlaceholder] = useState(RANDOM_PLACEHOLDERS[0]);
  const [forwardMsg, setForwardMsg] = useState<Message | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [nitroVariants, setNitroVariants] = useState<Record<string, string>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [nitroFlash, setNitroFlash] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  const chat = chats.find(c => c.id === chatId);
  const isSecret = chat?.type === 'secret';

  const pickRandomPlaceholder = () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_PLACEHOLDERS.length);
    setCurrentPlaceholder(RANDOM_PLACEHOLDERS[randomIndex]);
  };

  const randomizeNitroVariants = () => {
    const labels = ['NOS PURGE', 'REDLINE', 'DRIFT MODE', 'FAMILY', '10 SECOND CAR', 'SUPERCHARGED'];
    const newVariants: Record<string, string> = {};
    labels.forEach(label => {
      newVariants[label] = NITRO_GRADIENTS[Math.floor(Math.random() * NITRO_GRADIENTS.length)];
    });
    setNitroVariants(newVariants);
  };

  useEffect(() => {
    if (chatId) {
      setMessages([{ id: 'initial-' + chatId, senderId: chatId, senderName: chat?.name || 'Contact', text: isSecret ? encryptMessage('Handshake verified. Transmission line secure.') : 'Ready to roll?', timestamp: new Date(), isEncrypted: isSecret, type: 'text', status: 'read' }]);
      pickRandomPlaceholder();
      randomizeNitroVariants();
    }
  }, [chatId, isSecret]);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, isTyping]);

  // Voice to Text Setup (Dictation)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setInputText(prev => (prev + ' ' + transcript).trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        if (isRecording) {
          recognition.start(); // Keep listening if recording wasn't manually stopped
        }
      };

      recognitionRef.current = recognition;
    }
  }, [isRecording]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    
    // Typing indicator logic
    setIsLocalUserTyping(true);
    if (typingTimeoutRef.current) window.clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = window.setTimeout(() => {
      setIsLocalUserTyping(false);
    }, 1500);
  };

  const handleSendMessage = async (customText?: string, type: Message['type'] = 'text') => {
    const finalRawText = customText || inputText;
    if (!finalRawText.trim() && type === 'text') return;
    
    if (type === 'nitro') {
      setNitroFlash(true);
      setTimeout(() => setNitroFlash(false), 500);
      setRacingCars(Array.from({ length: 3 }).map(() => ({
        id: Math.random(), emoji: '🏎️', top: `${20 + Math.random() * 60}%`, animationClass: 'animate-drive-fast', filter: `hue-rotate(${Math.random() * 360}deg)`
      })));
      setTimeout(() => setRacingCars([]), 4500);
    }

    const newMessage: Message = { id: Date.now().toString(), senderId: currentUser.id, senderName: currentUser.name, text: isSecret ? encryptMessage(finalRawText) : finalRawText, timestamp: new Date(), isEncrypted: isSecret, type, status: 'sent', expiresAt: secretTimer ? Date.now() + secretTimer : undefined };
    setMessages(prev => [...prev, newMessage]);
    if (!customText) setInputText('');
    setIsLocalUserTyping(false);
    setActiveMenu(null);
    pickRandomPlaceholder();

    setIsTyping(true);
    const aiResponse = await getGeminiResponse(finalRawText, []);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), senderId: chatId || 'bot', senderName: chat?.name || 'FC Assistant', text: isSecret ? encryptMessage(aiResponse) : aiResponse, timestamp: new Date(), isEncrypted: isSecret, type: 'text', status: 'read' }]);
  };

  const handleTranslate = async (targetLang: string) => {
    if (!inputText.trim()) return;
    setIsTranslating(true);
    const translated = await translateText(inputText, targetLang);
    if (translated) setInputText(translated);
    setIsTranslating(false);
    setActiveMenu(null);
  };

  const handleReaction = (msgId: string, emoji: string) => {
    setMessages(prev => prev.map(m => {
      if (m.id !== msgId) return m;
      const reactions = m.reactions || [];
      const existing = reactions.find(r => r.emoji === emoji);
      if (existing) {
        return {
          ...m,
          reactions: reactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r)
        };
      } else {
        return {
          ...m,
          reactions: [...reactions, { emoji, count: 1, users: [currentUser.id] }]
        };
      }
    }));
    setReactionMsgId(null);
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Voice Recognition not supported in this browser. Transmission blocked.");
      return;
    }

    if (!isRecording) {
      setIsRecording(true);
      recognitionRef.current.start();
      speak("Voice input engaged", accessibility);
    } else {
      setIsRecording(false);
      recognitionRef.current.stop();
      speak("Voice transmission finalized", accessibility);
    }
  };

  const handleForward = (contactId: string) => {
    alert(`Payload relayed to secure frequency: ${contactId}`);
    setForwardMsg(null);
  };

  if (!chatId || !chat) return null;

  const bgStyle: React.CSSProperties = (chatBackground as any).url 
    ? { backgroundImage: `url(${(chatBackground as any).url})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : (chatBackground as any).videoUrl 
      ? { backgroundColor: (chatBackground as any).color || '#000' }
      : { background: (chatBackground as any).color, backgroundImage: (chatBackground as any).value, backgroundSize: (chatBackground as any).size };

  return (
    <div className={`flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-700 ${nitroFlash ? 'animate-[shake_0.2s_ease-in-out_infinite]' : ''}`} style={bgStyle} onClick={() => { setActiveMenu(null); setReactionMsgId(null); }}>
      {/* Video Background Renderer */}
      {(chatBackground as any).videoUrl && (
        <video 
          key={(chatBackground as any).videoUrl}
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-screen"
        >
          <source src={(chatBackground as any).videoUrl} type="video/mp4" />
        </video>
      )}

      {/* Nitro Flash Overlay */}
      {nitroFlash && (
        <div className="absolute inset-0 z-[100] bg-primary-500/20 mix-blend-overlay pointer-events-none animate-pulse" />
      )}

      <div className="absolute inset-0 opacity-20 pointer-events-none perspective-grid" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">{racingCars.map(car => (<div key={car.id} className={`absolute text-8xl ${car.animationClass}`} style={{ top: car.top, filter: car.filter }}>{car.emoji}</div>))}</div>
      
      {/* Header with Tool Tunnels */}
      <div className="h-24 border-b border-white/5 flex items-center justify-between px-6 bg-slate-950/90 backdrop-blur-xl z-40 sticky top-0 shadow-2xl">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="md:hidden text-white/60 hover:text-white"><ICONS.Search /></button>
          <div className="relative">
            <img src={chat.avatar} className="w-11 h-11 rounded-[18px] object-cover ring-2 ring-white/10" alt="" />
            {chat.online && <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-950 status-ring" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-white text-[15px]">{chat.name}</h3>
              <div className={isSecret ? "text-violet-400 drop-shadow-[0_0_5px_rgba(167,139,250,0.8)]" : "text-slate-600"}>
                <ICONS.Shield />
              </div>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">
                  {chat.online ? 'Transmission Active' : 'Signal Lost'}
               </span>
               {isLocalUserTyping && (
                  <span className="text-[9px] text-primary-500 font-black uppercase tracking-widest animate-pulse flex items-center gap-1">
                     • Typing...
                  </span>
               )}
            </div>
          </div>
        </div>

        {/* Top Tools Tunnel (Nitro and Racing Tools) */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
             <span className="text-[7px] font-black uppercase text-yellow-500 tracking-tighter mb-1">Nitro Tools</span>
             <div className="flex items-center bg-black/40 rounded-2xl px-2 py-1 gap-1 relative border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                <button 
                  onClick={(e) => { e.stopPropagation(); randomizeNitroVariants(); setActiveMenu(activeMenu === 'nitro' ? null : 'nitro'); }} 
                  className={`p-2 rounded-xl transition-all ${activeMenu === 'nitro' ? 'bg-yellow-500 text-black' : 'text-slate-400 hover:text-white'}`}
                  title="Nitro Boost"
                >
                  <ICONS.Nitro />
                  {activeMenu === 'nitro' && <NitroPicker variants={nitroVariants} onSelect={(n) => handleSendMessage(n, 'nitro')} />}
                </button>
             </div>
          </div>

          <div className="flex flex-col items-center">
             <span className="text-[7px] font-black uppercase text-blue-400 tracking-tighter mb-1">Racing Tools</span>
             <div className="flex items-center bg-black/40 rounded-2xl px-2 py-1 gap-1 relative border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === 'timer' ? null : 'timer'); }} 
                  className={`p-2 rounded-xl transition-all ${secretTimer ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'}`}
                  title="Self-Destruct"
                >
                  <ICONS.Timer />
                  {activeMenu === 'timer' && <TimerPicker onSelect={(t) => { setSecretTimer(t); setActiveMenu(null); }} selected={secretTimer} />}
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === 'cockpit' ? null : 'cockpit'); }} 
                  className={`p-2 rounded-xl transition-all ${activeMenu === 'cockpit' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'}`}
                  title="Cockpit Skins"
                >
                  <ICONS.Paint />
                  {activeMenu === 'cockpit' && <BackgroundPicker activeId={chatBackground.id} onSelect={(p) => { setChatBackground(p); setActiveMenu(null); }} />}
                </button>
             </div>
          </div>
          
          <div className="h-8 w-px bg-white/10 mx-1" />
          
          <button onClick={onStartCall} className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-primary-600 transition-all"><ICONS.Video /></button>
          <button className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-green-500 transition-all"><ICONS.Call /></button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 custom-scrollbar pb-10">
        {messages.map((msg) => {
          const isMe = msg.senderId === currentUser.id;
          const display = isSecret ? decryptMessage(msg.text) : msg.text;
          const hasReactions = msg.reactions && msg.reactions.length > 0;
          const isNitro = msg.type === 'nitro';

          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} mb-4 animate-in slide-in-from-bottom-2 duration-300`}>
              <div 
                onContextMenu={(e) => { e.preventDefault(); setForwardMsg(msg); }}
                onClick={(e) => { e.stopPropagation(); setReactionMsgId(reactionMsgId === msg.id ? null : msg.id); }}
                className={`max-w-[85%] relative rounded-[22px] p-3.5 shadow-2xl border-2 cursor-pointer transition-all active:scale-95 
                  ${isMe ? 'bg-primary-700 border-primary-600/50 text-white' : 'bg-slate-800/80 border-slate-700/50 text-slate-100 backdrop-blur-sm'}
                  ${isNitro ? 'animate-pulse shadow-[0_0_20px_rgba(234,179,8,0.5)] border-yellow-500/50 scale-105' : ''}`}
              >
                {reactionMsgId === msg.id && <ReactionPicker onSelect={(emoji) => handleReaction(msg.id, emoji)} />}

                {msg.type === 'image' ? <img src={display} className="rounded-xl w-full max-w-sm" alt="payload" /> : 
                 msg.type === 'voice' ? <div className="flex items-center gap-3 py-1"><ICONS.Waveform /><div className="w-32 h-1 bg-white/20 rounded-full relative overflow-hidden"><div className="absolute inset-y-0 left-0 bg-white w-2/3 animate-[shuttle_3s_infinite]" /></div><span className="text-[10px] font-bold">0:04</span></div> :
                 <p className={`text-[13.5px] leading-relaxed font-medium ${isNitro ? 'font-black italic tracking-tight' : ''}`}>{display}</p>}
                
                {hasReactions && (
                  <div className={`flex flex-wrap gap-1 mt-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                    {msg.reactions!.map((r, i) => (
                      <div key={i} className="bg-black/30 backdrop-blur-md rounded-full px-2 py-0.5 border border-white/10 flex items-center gap-1.5 animate-in zoom-in-50">
                        <span className="text-[10px]">{r.emoji}</span>
                        <span className="text-[8px] font-black">{r.count}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-[8px] mt-1.5 uppercase font-black tracking-widest opacity-40 flex items-center gap-1.5">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {isMe && (msg.status === 'read' ? <ICONS.Status.Read /> : <ICONS.Status.Sent />)}
                </div>
              </div>
            </div>
          );
        })}
        {isTyping && <div className="flex items-center gap-3 animate-pulse ml-4"><div className="flex gap-1 items-end h-6"><div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" /><div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" /></div><div className="text-primary-500/50 text-[10px] uppercase font-black italic tracking-[0.2em]">{chat.name} is revving...</div></div>}
      </div>

      {/* Bottom Input Area with Voice-to-Text Feature */}
      <div className="p-5 bg-slate-950/95 border-t border-white/5 z-40 backdrop-blur-2xl">
        <div className="bg-white/5 rounded-[32px] border border-white/10 p-2 flex items-center gap-1 focus-within:border-primary-500 transition-all relative shadow-2xl">
          <div className="flex items-center bg-black/30 rounded-2xl mr-2 px-1 py-1">
            <button onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === 'emoji' ? null : 'emoji'); }} className={`p-2.5 transition-all ${activeMenu === 'emoji' ? 'text-primary-500 scale-110' : 'text-slate-500 hover:text-white'}`} title="Emoji Pack"><ICONS.Emoji /></button>
            <button onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === 'gif' ? null : 'gif'); }} className={`p-2.5 transition-all ${activeMenu === 'gif' ? 'text-cyan-500 scale-110' : 'text-slate-500 hover:text-white'}`} title="Internet GIFs"><ICONS.Gif /></button>
            <button onClick={(e) => { e.stopPropagation(); uploadInputRef.current?.click(); }} className="p-2.5 text-slate-500 hover:text-white transition-colors" title="Attach Payload">
              <ICONS.Attach />
              <input type="file" ref={uploadInputRef} className="hidden" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = (ev) => handleSendMessage(ev.target?.result as string, 'image'); r.readAsDataURL(f); } }} />
            </button>
            
            {/* Voice-to-Text Button (Microphone) */}
            <button 
               onClick={(e) => { e.stopPropagation(); toggleRecording(); }} 
               className={`p-2.5 transition-all relative ${isRecording ? 'text-red-500 scale-125' : 'text-slate-500 hover:text-white'}`}
               title={isRecording ? "Stop Transcribing" : "Voice Dictation"}
            >
              {isRecording ? <ICONS.Stop /> : <ICONS.Mic />}
              {isRecording && (
                <div className="absolute -top-1 -right-1 flex gap-0.5 h-3 items-end">
                   <div className="w-0.5 h-2 bg-red-500 animate-[bounce_0.5s_infinite]" />
                   <div className="w-0.5 h-3 bg-red-500 animate-[bounce_0.3s_infinite]" />
                   <div className="w-0.5 h-2 bg-red-500 animate-[bounce_0.4s_infinite]" />
                </div>
              )}
            </button>
          </div>
          
          <textarea 
            value={inputText} 
            onChange={handleInputChange} 
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }} 
            placeholder={isRecording ? "Listening to driver..." : currentPlaceholder} 
            className={`flex-1 bg-transparent border-none focus:ring-0 text-sm py-3.5 text-white placeholder-slate-600 resize-none h-[54px] custom-scrollbar transition-all ${isRecording ? 'opacity-50' : ''}`} 
            rows={1} 
          />

          <div className="flex items-center gap-1 ml-1 relative">
            <button 
              onClick={(e) => { e.stopPropagation(); randomizeNitroVariants(); setActiveMenu(activeMenu === 'translate' ? null : 'translate'); }}
              className={`p-3 rounded-2xl transition-all ${activeMenu === 'translate' ? 'bg-primary-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'} ${isTranslating ? 'animate-pulse' : ''}`}
              title="Translate Hub"
            >
              <ICONS.Translate />
              {activeMenu === 'translate' && <LanguagePicker onSelect={handleTranslate} />}
            </button>

            <button onClick={() => handleSendMessage()} className="bg-primary-700 text-white p-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary-900/40">
              <ICONS.Send />
            </button>
          </div>

          {activeMenu === 'emoji' && <EmojiPicker onSelect={(e) => { setInputText(p => p + e); setActiveMenu(null); }} />}
          {activeMenu === 'gif' && <GifPicker onSelect={(url) => handleSendMessage(url, 'image')} />}
        </div>
      </div>

      {forwardMsg && <ForwardModal message={forwardMsg} onClose={() => setForwardMsg(null)} onForward={handleForward} />}
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px) rotate(-0.5deg); }
          50% { transform: translateX(2px) rotate(0.5deg); }
          75% { transform: translateX(-1px); }
        }
        .perspective-grid { background: linear-gradient(rgba(239, 68, 68, 0.08) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(239, 68, 68, 0.08) 1.5px, transparent 1.5px); background-size: 50px 50px; transform: perspective(700px) rotateX(70deg) translateY(-300px); mask-image: linear-gradient(to top, black, transparent 85%); }
      `}</style>
    </div>
  );
};

export default ChatWindow;