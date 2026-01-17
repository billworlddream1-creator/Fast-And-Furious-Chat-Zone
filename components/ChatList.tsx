import React, { useEffect, useRef, useState } from 'react';
import { ICONS } from '../constants';
import { Chat, AccessibilitySettings } from '../types';
import { speak } from '../utils/accessibility';

interface ChatListProps {
  chats: Chat[];
  selectedChatId: string | null;
  setSelectedChatId: (id: string) => void;
  filter: string;
  onOpenAddContact: () => void;
  onOpenCreateGroup: () => void;
  onOpenGossip: () => void;
  onOpenReceipts?: () => void;
  accessibility?: AccessibilitySettings;
  isLocationSharingEnabled?: boolean;
  onToggleLocationSharing?: () => void;
}

const ChatList: React.FC<ChatListProps> = ({ 
  chats: allChats, 
  selectedChatId, 
  setSelectedChatId, 
  filter, 
  onOpenAddContact, 
  onOpenGossip, 
  onOpenReceipts, 
  accessibility,
  isLocationSharingEnabled = false,
  onToggleLocationSharing
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAiFilterActive, setIsAiFilterActive] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const prevUnreadCounts = useRef<Record<string, number>>({});

  // Filter logic: Base type filter + Search Term + AI Extraction
  const filteredChats = allChats
    .filter(c => (filter === 'chats' ? c.type !== 'secret' : c.type === 'group') || filter === 'chats')
    .filter(c => {
      const matchesSearch = 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (c.lastMessage && c.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()));
      
      // If AI filter is active, only show chats where the last message sounds like the assistant or contains "Engine" (mock)
      if (isAiFilterActive) {
        const isAiRelated = c.lastMessage?.toLowerCase().includes('engine') || 
                           c.lastMessage?.toLowerCase().includes('transmission') ||
                           c.name === 'FC Assistant';
        return matchesSearch && isAiRelated;
      }
      
      return matchesSearch;
    });

  useEffect(() => {
    if (accessibility?.enabled) {
      filteredChats.forEach(chat => {
        const prev = prevUnreadCounts.current[chat.id] || 0;
        if (chat.unreadCount > prev) {
           speak(`New message from ${chat.name}`, accessibility);
        }
        prevUnreadCounts.current[chat.id] = chat.unreadCount;
      });
    }
  }, [allChats, accessibility]);

  const toggleAiFilter = () => {
    const newState = !isAiFilterActive;
    setIsAiFilterActive(newState);
    if (newState) {
      speak("AI extraction mode engaged. Scanning logs.", accessibility || { enabled: false, gender: 'female' });
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden relative">
      {/* Search area with AI Extraction Toggle */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/30">
        <div className={`relative transition-all duration-500 rounded-2xl border-2 ${isAiFilterActive ? 'border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] bg-cyan-50/20' : 'border-slate-200 bg-white'}`}>
          <div className={`absolute inset-y-0 left-4 flex items-center pointer-events-none transition-colors ${isAiFilterActive ? 'text-cyan-500' : 'text-slate-400'}`}>
            <ICONS.Search />
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isAiFilterActive ? "EXTRACTING AI DATA..." : "Search logs..."} 
            className="w-full bg-transparent border-none py-2.5 pl-12 pr-12 text-xs font-black uppercase tracking-wider focus:ring-0 outline-none placeholder-slate-400"
          />
          <button 
            onClick={toggleAiFilter}
            className={`absolute inset-y-2 right-2 px-2.5 rounded-xl flex items-center justify-center transition-all ${isAiFilterActive ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50 scale-105' : 'bg-slate-100 text-slate-400 hover:text-slate-600'}`}
            title="Extract AI Transmissions"
          >
            <span className="text-[9px] font-black italic tracking-tighter">AI</span>
          </button>
        </div>
      </div>

      {/* Chat List Items */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pb-24">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-12 text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center opacity-20 ${isAiFilterActive ? 'text-cyan-600 animate-pulse' : 'text-slate-400'}`}>
              <ICONS.Ghost />
            </div>
            <p className="mt-4 text-[10px] font-black uppercase tracking-widest italic text-slate-400">
              {isAiFilterActive ? 'No AI payloads found' : 'No frequency detected'}
            </p>
            {searchTerm && <button onClick={() => {setSearchTerm(''); setIsAiFilterActive(false);}} className="mt-4 text-primary-600 text-[9px] font-black uppercase tracking-widest hover:underline">Clear Scanners</button>}
          </div>
        ) : (
          filteredChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChatId(chat.id)}
              className={`w-full px-5 py-4 flex items-center gap-4 transition-all duration-300 relative border-b border-slate-50
                ${selectedChatId === chat.id 
                  ? 'bg-primary-50/50' 
                  : 'hover:bg-slate-50'}`}
            >
              <div className="relative shrink-0">
                <div className={`p-0.5 rounded-2xl border-2 transition-colors ${selectedChatId === chat.id ? 'border-primary-600' : 'border-transparent'}`}>
                  <img src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-xl object-cover shadow-sm" />
                </div>
                {chat.online && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white status-ring shadow-sm" />
                )}
              </div>
              
              <div className="flex-1 text-left min-w-0 py-1">
                <div className="flex justify-between items-center mb-1">
                  <span className={`font-black truncate text-[14px] ${selectedChatId === chat.id ? 'text-primary-800' : 'text-slate-900'}`}>
                    {chat.name}
                  </span>
                  <span className={`text-[9px] font-black uppercase tracking-wider ${chat.unreadCount > 0 ? 'text-primary-600' : 'text-slate-400'}`}>
                    {chat.lastMessageTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <p className={`text-[12px] truncate pr-2 font-medium flex items-center gap-1.5 ${chat.unreadCount > 0 ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                    {chat.type === 'secret' && <span className="text-violet-500"><ICONS.Shield /></span>}
                    {chat.lastMessage}
                  </p>
                  {chat.unreadCount > 0 && (
                    <span className="bg-primary-700 text-white text-[10px] font-black px-2 py-0.5 rounded-full min-w-[20px] text-center shadow-lg animate-pulse">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>

              {selectedChatId === chat.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-700" />
              )}
            </button>
          ))
        )}
      </div>

      {/* Speed Dial FAB Menu */}
      <div className="absolute bottom-6 right-6 z-40 flex flex-col items-end gap-4 pointer-events-none">
        {isMenuOpen && (
          <div className="flex flex-col items-end gap-3 pointer-events-auto animate-in slide-in-from-bottom-10 fade-in duration-200">
            <button 
              onClick={() => { onOpenAddContact(); setIsMenuOpen(false); }}
              className="flex items-center gap-2 group animate-in zoom-in-75 slide-in-from-bottom-5 duration-300"
              aria-label="New Chat"
            >
              <span className="bg-white text-primary-800 text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                New Chat
              </span>
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)] flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_25px_rgba(220,38,38,0.8)] hover:bg-primary-500 group-hover:animate-pulse">
                <ICONS.UserPlus />
              </div>
            </button>

            <button 
              onClick={() => { if(onOpenReceipts) onOpenReceipts(); setIsMenuOpen(false); }}
              className="flex items-center gap-2 group animate-in zoom-in-90 slide-in-from-bottom-3 duration-200 delay-75"
              aria-label="Receipt Log"
            >
              <span className="bg-white text-primary-800 text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Receipt Log
              </span>
              <div className="w-10 h-10 bg-slate-700 hover:bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110">
                <ICONS.FileText />
              </div>
            </button>

            {onToggleLocationSharing && (
              <button 
                onClick={() => onToggleLocationSharing()}
                className="flex items-center gap-2 group animate-in zoom-in-90 slide-in-from-bottom-3 duration-200 delay-100"
                aria-label="Toggle Location"
              >
                <span className="bg-white text-primary-800 text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Location: {isLocationSharingEnabled ? 'ON' : 'OFF'}
                </span>
                <div className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 border-2
                  ${isLocationSharingEnabled 
                    ? 'bg-green-500 text-white border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.5)]' 
                    : 'bg-slate-200 text-slate-400 border-slate-300'}`}
                >
                  <ICONS.MapPin />
                </div>
              </button>
            )}
          </div>
        )}

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`w-14 h-14 bg-primary-700 text-white rounded-full shadow-2xl nitro-glow flex items-center justify-center transition-all z-40 border-4 border-white/10 pointer-events-auto
            ${isMenuOpen ? 'rotate-90 bg-slate-800' : 'hover:scale-110 active:scale-95'}`}
        >
          {isMenuOpen ? <ICONS.X /> : <ICONS.Plus />} 
        </button>
      </div>
    </div>
  );
};

export default ChatList;