
import React from 'react';
import { ICONS, MOCK_CALLS } from '../constants';

const CallHistoryList: React.FC = () => {
  return (
    <div className="w-full flex flex-col bg-slate-50 h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
           <h2 className="text-xl font-racing font-black italic text-slate-800 tracking-tighter">TRANSMISSION LOGS</h2>
           <button className="text-red-700 hover:bg-red-50 p-2 rounded-xl transition-all"><ICONS.Call /></button>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <ICONS.Search />
          </div>
          <input 
            type="text" 
            placeholder="Search frequencies..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-bold uppercase tracking-wider focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 custom-scrollbar">
        {MOCK_CALLS.map((call, idx) => {
          const isMissed = call.status === 'missed';
          const isIncoming = call.status === 'incoming';
          const isOutgoing = call.status === 'outgoing';

          return (
            <div
              key={call.id}
              className={`group w-full p-4 rounded-[20px] flex items-center gap-4 transition-all duration-300 relative overflow-hidden bg-white border shadow-sm
                ${isMissed ? 'border-red-100 hover:border-red-200 hover:shadow-red-100' : 'border-slate-100 hover:border-slate-300 hover:shadow-md'}
                animate-in slide-in-from-bottom-2
              `}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Status Indicator Bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${isMissed ? 'bg-red-600' : isIncoming ? 'bg-green-500' : 'bg-blue-500'}`} />

              <div className="relative ml-2">
                <img src={call.avatar} alt={call.contactName} className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm" />
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center text-white shadow-md border-2 border-white text-[10px]
                    ${isMissed ? 'bg-red-600' : isIncoming ? 'bg-green-500' : 'bg-blue-500'}`}>
                    {call.type === 'video' ? <ICONS.Video /> : <ICONS.Call />}
                </div>
              </div>
              
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className={`font-black truncate text-sm ${isMissed ? 'text-red-700' : 'text-slate-900'}`}>
                    {call.contactName}
                  </span>
                  <span className="text-[9px] shrink-0 font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-md">
                    {call.timestamp.toLocaleDateString([], { weekday: 'short' })}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span className={`transition-transform duration-500 ${isIncoming ? 'group-hover:translate-y-1' : isOutgoing ? 'group-hover:-translate-y-1' : 'group-hover:scale-110'}`}>
                      {isIncoming && <ICONS.CallHistory.Incoming />}
                      {isOutgoing && <ICONS.CallHistory.Outgoing />}
                      {isMissed && <ICONS.CallHistory.Missed />}
                    </span>
                    <span className={isMissed ? 'text-red-600' : ''}>
                        {isMissed ? 'Connection Lost' : call.status}
                    </span>
                  </div>
                  {call.duration && (
                    <span className="text-[9px] font-black text-slate-300 bg-slate-100 px-1.5 rounded flex items-center gap-1">
                       <div className="w-1 h-1 rounded-full bg-slate-400" /> {call.duration}
                    </span>
                  )}
                </div>
              </div>
              
              <button className={`p-3 rounded-xl transition-all shadow-sm opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0
                  ${isMissed ? 'bg-red-50 text-red-700 hover:bg-red-600 hover:text-white' : 'bg-slate-50 text-slate-600 hover:bg-green-500 hover:text-white'}
              `}>
                <ICONS.Call />
              </button>
            </div>
          );
        })}
      </div>
      
      {/* Decorative Footer */}
      <div className="p-4 text-center border-t border-slate-100 bg-white/50 backdrop-blur-sm">
        <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.4em]">Secure Line • End-to-End</p>
      </div>
    </div>
  );
};

export default CallHistoryList;
