import React, { useState, useRef } from 'react';
import { ICONS } from '../constants';
import { AccessibilitySettings, User } from '../types';
import { speak } from '../utils/accessibility';

interface SettingsProps {
  onClose: () => void;
  onOpenPremium: () => void;
  onOpenVerify: () => void;
  onOpenAdmin: () => void;
  isVerified: boolean;
  accessibility?: AccessibilitySettings;
  setAccessibility?: (settings: AccessibilitySettings) => void;
  currentUser: User;
  onUpdateUser: (user: User) => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose, onOpenPremium, onOpenVerify, onOpenAdmin, isVerified, accessibility, setAccessibility, currentUser, onUpdateUser }) => {
  const [activeSection, setActiveSection] = useState('profile');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const shareProfile = () => {
    if (navigator.share) {
      navigator.share({
        title: 'FC Zone Crew Invite',
        text: 'Join my high-speed crew on FC Zone!',
        url: window.location.href,
      });
    } else {
      alert("Crew link copied to clipboard!");
    }
  };

  const toggleVoice = () => {
    if (setAccessibility && accessibility) {
      const newEnabled = !accessibility.enabled;
      setAccessibility({ ...accessibility, enabled: newEnabled });
      if (newEnabled) {
        speak("Voice assistance enabled", { ...accessibility, enabled: true });
      }
    }
  };

  const toggleGender = (gender: 'male' | 'female') => {
    if (setAccessibility && accessibility) {
      const newSettings = { ...accessibility, gender };
      setAccessibility(newSettings);
      speak(`Voice changed to ${gender}`, newSettings);
    }
  };

  const toggleFont = (mode: 'inter' | 'racing') => {
    if (setAccessibility && accessibility) {
      const newSettings = { ...accessibility, fontMode: mode };
      setAccessibility(newSettings);
      speak(`Font shifted to ${mode === 'racing' ? 'Racing Spec' : 'Standard Spec'}`, newSettings);
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          onUpdateUser({ ...currentUser, avatar: ev.target.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const socialPlatforms = [
    { 
      id: 'whatsapp', 
      name: 'WhatsApp', 
      icon: <ICONS.WhatsApp />, 
      color: 'bg-green-500 shadow-green-200', 
      desc: 'Sync family contacts',
      link: 'https://wa.me/' 
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: <ICONS.Instagram />, 
      color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 shadow-purple-200', 
      desc: 'Share crew vinyls',
      link: 'https://instagram.com/' 
    },
    { 
      id: 'twitter', 
      name: 'X / Twitter', 
      icon: <ICONS.TwitterX />, 
      color: 'bg-black shadow-slate-200', 
      desc: 'Global transmissions',
      link: 'https://twitter.com/' 
    },
  ];

  const sections = [
    { id: 'profile', icon: <ICONS.Users />, label: 'Profile' },
    { id: 'nitro', icon: <ICONS.Nitro />, label: 'Nitro Status' },
    { id: 'accessibility', icon: <ICONS.Mic />, label: 'Audio & Visual' },
    { id: 'privacy', icon: <ICONS.Shield />, label: 'Security' },
    { id: 'connected', icon: <ICONS.External />, label: 'Connected Apps' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="w-full max-w-4xl bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-200 flex flex-col md:flex-row h-[90vh] md:h-[600px]">
        
        {/* Settings Sidebar */}
        <div className="md:w-1/3 menu-gradient p-6 md:p-8 text-white flex flex-col justify-between overflow-hidden">
          <div>
            <h2 className="text-xl md:text-2xl font-racing font-black italic mb-4 md:mb-8 tracking-tighter">GARAGE SETTINGS</h2>
            <div className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar pb-4 md:pb-0">
              {sections.map(s => (
                <button 
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`shrink-0 md:w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${activeSection === s.id ? 'bg-white/20 border-white/20' : 'border-transparent hover:bg-white/5'}`}
                >
                  <div className={activeSection === s.id ? 'text-white' : 'text-white/40'}>{s.icon}</div>
                  <span className="font-black uppercase tracking-widest text-[9px] md:text-[11px] whitespace-nowrap">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button onClick={onClose} className="flex items-center gap-3 text-white/40 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest mt-auto pt-8 md:pt-0">
            <ICONS.X /> Exit Dashboard
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-slate-50 p-6 md:p-12 overflow-y-auto custom-scrollbar">
          {activeSection === 'profile' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-12 text-center md:text-left">
                <div className="relative group">
                  <img src={currentUser.avatar} className="w-24 h-24 rounded-[32px] object-cover border-4 border-white shadow-xl" alt="" />
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleAvatarChange}
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-2 -right-2 bg-primary-700 text-white p-2 rounded-xl shadow-lg hover:scale-110 transition-transform"
                    title="Change Avatar"
                  >
                    <ICONS.Camera />
                  </button>
                </div>
                <div className="flex-1 w-full max-w-sm">
                  <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                     <input 
                        value={currentUser.name}
                        onChange={(e) => onUpdateUser({ ...currentUser, name: e.target.value })}
                        className="text-2xl font-black text-slate-900 tracking-tight bg-transparent border-b-2 border-transparent focus:border-primary-500 outline-none w-full text-center md:text-left"
                        placeholder="Driver Name"
                     />
                  </div>
                  <input 
                    value={currentUser.status}
                    onChange={(e) => onUpdateUser({ ...currentUser, status: e.target.value })}
                    className="text-slate-500 text-sm font-medium italic mb-2 bg-transparent border-b-2 border-transparent focus:border-slate-300 outline-none w-full text-center md:text-left"
                    placeholder="Set your status..."
                  />
                  
                  <div className="flex justify-center md:justify-start gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${isVerified ? 'bg-green-100 text-green-700 border-green-200' : 'bg-primary-50 text-primary-700 border-primary-100'}`}>
                      {isVerified ? 'VERIFIED DRIVER' : 'GUEST STATUS'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button onClick={onOpenVerify} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-left group">
                  <div className="text-primary-700 mb-3 group-hover:scale-110 transition-transform"><ICONS.Check /></div>
                  <h4 className="font-black text-xs uppercase tracking-widest text-slate-800 mb-1">Verify Identity</h4>
                  <p className="text-[10px] text-slate-400 font-bold leading-tight">Secures your garage with phone or email authentication.</p>
                </button>
                <button onClick={shareProfile} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-left group">
                  <div className="text-blue-600 mb-3 group-hover:scale-110 transition-transform"><ICONS.Share /></div>
                  <h4 className="font-black text-xs uppercase tracking-widest text-slate-800 mb-1">Invite Crew</h4>
                  <p className="text-[10px] text-slate-400 font-bold leading-tight">Share your nitro link to other media directly.</p>
                </button>
              </div>
            </div>
          )}

          {activeSection === 'nitro' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
               <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-[32px] p-8 text-white shadow-xl nitro-glow mb-8">
                  <h3 className="text-2xl md:text-3xl font-racing font-black italic mb-2 leading-none">FUEL UP</h3>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 opacity-90">No active subscription found.</p>
                  <button onClick={onOpenPremium} className="bg-white text-orange-600 px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-[11px] shadow-lg hover:brightness-110">
                    Get Nitro Now
                  </button>
               </div>
               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Nitro Benefits</h4>
                 <div className="grid grid-cols-1 gap-2">
                   {['Exclusive Car Avatars', 'Global Nitro Emoji', 'Custom Chat Bubbles', 'Bypass Speed Limits'].map(b => (
                     <div key={b} className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center justify-between">
                       <span className="text-[11px] font-bold text-slate-700">{b}</span>
                       <div className="text-slate-300"><ICONS.Check /></div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          )}

          {activeSection === 'accessibility' && accessibility && (
             <div className="animate-in slide-in-from-right-4 duration-300">
                <h3 className="text-xl font-black text-slate-900 mb-2 uppercase italic tracking-tighter">Cockpit Assistance</h3>
                <p className="text-slate-400 text-xs font-bold leading-relaxed mb-8">Customize your drive experience and HUD interfaces.</p>

                <div className="space-y-6">
                  {/* Voice Toggle */}
                  <div className="p-6 bg-white rounded-[24px] border border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm uppercase italic">Audio Guidance</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{accessibility.enabled ? 'Enabled' : 'Disabled'}</p>
                    </div>
                    <button 
                      onClick={toggleVoice}
                      className={`w-14 h-8 rounded-full relative transition-colors ${accessibility.enabled ? 'bg-primary-600' : 'bg-slate-200'}`}
                    >
                      <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${accessibility.enabled ? 'translate-x-6' : ''}`} />
                    </button>
                  </div>

                  {/* Font Toggle */}
                  <div className="p-6 bg-white rounded-[24px] border border-slate-100">
                     <h4 className="font-bold text-slate-800 text-sm mb-4 uppercase italic">Font Transmission (HUD Font)</h4>
                     <div className="flex gap-2">
                        <button 
                          onClick={() => toggleFont('inter')}
                          className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${accessibility.fontMode === 'inter' || !accessibility.fontMode ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                        >
                          Standard (Inter)
                        </button>
                        <button 
                          onClick={() => toggleFont('racing')}
                          className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${accessibility.fontMode === 'racing' ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                        >
                          Racing (Exo 2)
                        </button>
                     </div>
                  </div>

                  <div className="p-6 bg-white rounded-[24px] border border-slate-100">
                     <h4 className="font-bold text-slate-800 text-sm mb-4 uppercase italic">Assistant Voice Signature</h4>
                     <div className="flex gap-2">
                        <button 
                          onClick={() => toggleGender('male')}
                          className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 ${accessibility.gender === 'male' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-transparent bg-slate-50 text-slate-500'}`}
                        >
                          Male
                        </button>
                        <button 
                          onClick={() => toggleGender('female')}
                          className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 ${accessibility.gender === 'female' ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-transparent bg-slate-50 text-slate-500'}`}
                        >
                          Female
                        </button>
                     </div>
                  </div>
                </div>
             </div>
          )}

          {activeSection === 'privacy' && (
             <div className="animate-in slide-in-from-right-4 duration-300">
               <div className="space-y-4">
                  <h3 className="text-xl font-black text-slate-900 mb-4">SYSTEM ACCESS</h3>
                  <button onClick={onOpenAdmin} className="w-full p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-between hover:bg-slate-800 transition-colors group">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest mb-1 group-hover:text-primary-400 transition-colors">Admin Console</h4>
                      <p className="text-[10px] text-slate-400">Access system logs and payment configuration.</p>
                    </div>
                    <ICONS.Settings />
                  </button>
               </div>
             </div>
          )}

          {activeSection === 'connected' && (
            <div className="animate-in slide-in-from-right-4 duration-300 space-y-8">
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-2">EXTERNAL CHANNELS</h3>
                <p className="text-slate-400 text-xs font-bold leading-relaxed mb-6">Sync your frequency across platforms to find allies faster.</p>
                
                <div className="space-y-3">
                  {socialPlatforms.map(platform => (
                    <a 
                      key={platform.id}
                      href={platform.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full p-5 bg-white border border-slate-200 rounded-[28px] flex items-center justify-between group hover:border-slate-400 transition-all shadow-sm hover:shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${platform.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                          {platform.icon}
                        </div>
                        <div className="text-left">
                          <span className="font-black text-[11px] uppercase tracking-widest text-slate-900">{platform.name}</span>
                          <p className="text-[9px] font-bold text-slate-400">{platform.desc}</p>
                        </div>
                      </div>
                      <div className="text-slate-300 group-hover:text-primary-700 group-hover:translate-x-1 transition-all">
                        <ICONS.External />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-primary-50 rounded-[32px] border border-primary-100">
                <h4 className="font-black text-xs uppercase tracking-widest text-primary-800 mb-2">Social Sync Mode</h4>
                <p className="text-[10px] font-bold text-primary-600 leading-relaxed">
                  When enabled, your status will automatically update to "Racing" across all connected transmissions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;