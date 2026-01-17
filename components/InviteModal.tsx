
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface InviteModalProps {
  onClose: () => void;
}

const InviteModal: React.FC<InviteModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const inviteLink = "https://fczone.app/join/toretto-family";

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareActions = [
    { 
      id: 'whatsapp', 
      name: 'WhatsApp', 
      icon: <ICONS.WhatsApp />, 
      color: 'bg-[#25D366]', 
      link: `https://wa.me/?text=${encodeURIComponent("Join the crew on FC Zone! High-speed, encrypted messaging for the family: " + inviteLink)}` 
    },
    { 
      id: 'twitter', 
      name: 'X / Twitter', 
      icon: <ICONS.TwitterX />, 
      color: 'bg-black', 
      link: `https://twitter.com/intent/tweet?text=${encodeURIComponent("Assembling the crew on @FCZoneApp. Join the mission: " + inviteLink)}` 
    },
    { 
      id: 'telegram', 
      name: 'Telegram', 
      icon: <ICONS.Telegram />, 
      color: 'bg-[#0088cc]', 
      link: `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent("Join the FC Zone family!")}` 
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-white rounded-[40px] overflow-hidden shadow-[0_0_80px_rgba(220,38,38,0.2)] border border-slate-200">
        <div className="menu-gradient p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-all">
            <ICONS.X />
          </button>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4">
             <ICONS.UserPlus />
          </div>
          <h2 className="text-2xl font-racing font-black italic mb-1">RECRUIT ALLIES</h2>
          <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest opacity-80">Expansion is the only way forward.</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Share Link */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Frequency Link</label>
            <div className="flex bg-slate-100 p-2 rounded-2xl border border-slate-200 group focus-within:border-red-500/50 transition-all">
              <input 
                type="text" 
                readOnly 
                value={inviteLink}
                className="flex-1 bg-transparent border-none outline-none text-xs font-bold px-3 text-slate-600 truncate"
              />
              <button 
                onClick={handleCopy}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'}`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Platform Actions */}
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Direct Transmission</label>
            <div className="grid grid-cols-3 gap-3">
              {shareActions.map(action => (
                <a 
                  key={action.id}
                  href={action.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 rounded-[28px] bg-slate-50 border border-slate-100 hover:border-red-200 hover:bg-red-50/30 transition-all group"
                >
                  <div className={`w-10 h-10 ${action.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-slate-500">{action.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="px-8 pb-8 text-center">
          <p className="text-[9px] text-slate-400 font-bold leading-relaxed">
            Every successful recruit increases your Nitro limit by 10%.<br/>
            <span className="text-red-700">Family is power.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InviteModal;
