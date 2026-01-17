
import React from 'react';
import { ICONS } from '../constants';

interface ReceiptLogProps {
  onClose: () => void;
}

const ReceiptLog: React.FC<ReceiptLogProps> = ({ onClose }) => {
  const logs = [
    { id: 1, time: '10:42 AM', event: 'Message Delivered to Brian', status: 'success' },
    { id: 2, time: '10:41 AM', event: 'Read Receipt from Roman', status: 'read' },
    { id: 3, time: '10:30 AM', event: 'Secure Handshake Established', status: 'secure' },
    { id: 4, time: '09:15 AM', event: 'Missed Call from Tej', status: 'alert' },
    { id: 5, time: '08:55 AM', event: 'Group "The Family" Created', status: 'success' },
    { id: 6, time: '08:45 AM', event: 'Nitro Boost Activated', status: 'success' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in zoom-in-95">
      <div className="w-full max-w-sm bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-200">
        <div className="menu-gradient p-6 flex justify-between items-center text-white">
          <h2 className="text-xl font-racing font-black italic">RECEIPT LOG</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors"><ICONS.X /></button>
        </div>
        <div className="p-4 space-y-3 bg-slate-50 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {logs.map(log => (
            <div key={log.id} className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-3 h-3 rounded-full shrink-0 ${log.status === 'success' ? 'bg-green-500 shadow-green-200 shadow-sm' : log.status === 'read' ? 'bg-blue-500 shadow-blue-200 shadow-sm' : log.status === 'secure' ? 'bg-purple-500 shadow-purple-200 shadow-sm' : 'bg-red-500 shadow-red-200 shadow-sm'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{log.event}</p>
                <p className="text-[10px] text-slate-400 font-mono font-medium">{log.time}</p>
              </div>
              <div className="text-slate-300">
                <ICONS.Check />
              </div>
            </div>
          ))}
          <div className="text-center pt-2">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">End of Transmission</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptLog;
