
import React, { useEffect, useState } from 'react';
import { getGossipFeed } from '../services/geminiService';
import { ICONS } from '../constants';

interface GossipItem {
  id: string;
  headline: string;
  snippet: string;
  hashtags: string[];
  likes: string;
}

const GossipZone: React.FC = () => {
  const [news, setNews] = useState<GossipItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGossip = async () => {
    setLoading(true);
    const data = await getGossipFeed();
    setNews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchGossip();
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-red-900/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-900/20 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="p-6 pb-4 shrink-0 relative z-10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className="animate-pulse text-red-500"><ICONS.Flame /></span>
             <h2 className="text-xs font-black uppercase tracking-[0.3em] text-red-500">Live Feed</h2>
          </div>
          <h1 className="text-3xl font-racing font-black italic tracking-tighter text-white">THE GOSSIP ZONE</h1>
        </div>
        <button 
          onClick={fetchGossip} 
          disabled={loading}
          className={`p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all ${loading ? 'animate-spin opacity-50' : ''}`}
        >
          <ICONS.Refresh />
        </button>
      </div>

      {/* Ticker */}
      <div className="bg-red-600/20 border-y border-red-500/30 py-2 overflow-hidden whitespace-nowrap mb-4 relative z-10">
        <div className="inline-block animate-[marquee_20s_linear_infinite] text-[10px] font-black uppercase tracking-widest text-red-100">
           BREAKING: NEW SPEED RECORD SET IN TOKYO • POLICE CRACKDOWN ON NIGHT RACES • INFLUENCER "SPEED_KING" SPOTTED IN RIO • NITRO PRICES SURGE • BREAKING: NEW SPEED RECORD SET IN TOKYO •
        </div>
      </div>

      {/* News Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar relative z-10">
        {loading && news.length === 0 ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-800/50 rounded-3xl p-4 animate-pulse h-48 border border-white/5" />
            ))}
          </div>
        ) : (
          news.map((item, index) => (
            <div 
              key={item.id || index} 
              className="group bg-slate-800/40 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden hover:bg-slate-800/60 hover:border-red-500/30 transition-all duration-300 animate-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/${item.id}news/600/300`} 
                  alt="News" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className="bg-red-600 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">Viral</span>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-black italic leading-tight mb-2 text-slate-100 group-hover:text-red-400 transition-colors">
                  {item.headline}
                </h3>
                <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4 line-clamp-3">
                  {item.snippet}
                </p>
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <div className="flex gap-2 text-[9px] text-blue-300 font-bold uppercase tracking-wider">
                    {item.hashtags?.slice(0, 3).map(tag => (
                      <span key={tag}>#{tag.replace('#', '')}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-black">
                     <span className="text-red-500">♥</span> {item.likes}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        
        {!loading && (
          <div className="text-center py-6">
            <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">End of Feed</p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default GossipZone;
