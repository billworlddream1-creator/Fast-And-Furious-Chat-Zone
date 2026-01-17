import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';

interface AdminPortalProps {
  onClose: () => void;
}

interface LogEntry {
  id: string;
  timestamp: Date;
  action: string;
  user: string;
  status: 'success' | 'warning' | 'error';
  details: string;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'payment'>('monitor');
  const [paymentAddress, setPaymentAddress] = useState('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
  const [isEditingPayment, setIsEditingPayment] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filterUser, setFilterUser] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    // Generate initial mock logs
    const initialLogs: LogEntry[] = [
      { id: '1', timestamp: new Date(), action: 'System Init', user: 'System', status: 'success', details: 'Core services started' },
      { id: '2', timestamp: new Date(Date.now() - 5000), action: 'User Login', user: 'Dominic T.', status: 'success', details: 'Auth token generated' },
      { id: '3', timestamp: new Date(Date.now() - 15000), action: 'Message Encrypted', user: 'Brian O.', status: 'success', details: 'AES-256' },
      { id: '4', timestamp: new Date(Date.now() - 45000), action: 'Failed Auth', user: 'Unknown IP', status: 'warning', details: '3 failed attempts' },
    ];
    setLogs(initialLogs);

    // Simulate live logs
    const interval = setInterval(() => {
      const actions = ['Message Deleted', 'Nitro Purchased', 'Group Created', 'Login Attempt', 'Sync Device', 'Packet Intercepted', 'AI Metaphor Generated'];
      const users = ['Roman P.', 'Tej P.', 'Han L.', 'System', 'Gisele Y.', 'Cipher', 'FC Assistant'];
      const statuses: ('success' | 'warning' | 'error')[] = ['success', 'success', 'success', 'warning', 'error'];
      const detailsList = ['Operation completed', 'Latency < 20ms', 'Encryption key rotated', 'Suspicious payload', 'Connection timeout', 'Shifted to 10th gear'];

      const newLog: LogEntry = {
        id: Date.now().toString(),
        timestamp: new Date(),
        action: actions[Math.floor(Math.random() * actions.length)],
        user: users[Math.floor(Math.random() * users.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        details: detailsList[Math.floor(Math.random() * detailsList.length)]
      };

      setLogs(prev => [newLog, ...prev].slice(0, 50));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSavePayment = () => {
    setIsEditingPayment(false);
    setLogs(prev => [{
      id: Date.now().toString(),
      timestamp: new Date(),
      action: 'Payment Address Updated',
      user: 'Admin',
      status: 'success',
      details: `New: ${paymentAddress.substring(0,8)}...`
    }, ...prev]);
  };

  const filteredLogs = logs.filter(log => {
    const userMatch = log.user.toLowerCase().includes(filterUser.toLowerCase());
    const dateStr = log.timestamp.toISOString().split('T')[0];
    const dateMatch = filterDate ? dateStr === filterDate : true;
    return userMatch && dateMatch;
  });

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-4xl bg-slate-900 rounded-[32px] overflow-hidden shadow-2xl border border-slate-700 flex flex-col h-[80vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-700 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-600 text-white">
              <ICONS.Settings />
            </div>
            <div>
              <h2 className="text-xl font-racing font-black italic text-white tracking-wide">ADMIN PORTAL</h2>
              <p className="text-xs text-slate-400 font-mono uppercase">Secure Data Relay Hub</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ICONS.X />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 bg-slate-900 border-r border-slate-800 p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('monitor')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${activeTab === 'monitor' ? 'bg-primary-900/20 text-primary-400 border border-primary-900/50' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <ICONS.Grid />
              <span className="text-xs font-bold uppercase tracking-wider">Activity Monitor</span>
            </button>
            <button 
              onClick={() => setActiveTab('payment')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${activeTab === 'payment' ? 'bg-primary-900/20 text-primary-400 border border-primary-900/50' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <ICONS.Nitro />
              <span className="text-xs font-bold uppercase tracking-wider">Payment Config</span>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 bg-slate-950 p-6 overflow-y-auto custom-scrollbar">
            
            {activeTab === 'monitor' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                  <h3 className="text-white font-bold text-sm uppercase tracking-widest">Live System Logs</h3>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative w-full sm:w-48">
                       <input 
                          type="text" 
                          placeholder="Filter frequency..." 
                          value={filterUser}
                          onChange={(e) => setFilterUser(e.target.value)}
                          className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-3 py-2 outline-none focus:border-primary-500 w-full"
                       />
                       <button 
                        onClick={() => setFilterUser('FC Assistant')}
                        className="absolute right-2 inset-y-1 bg-slate-800 text-[8px] font-black text-primary-400 px-1.5 rounded uppercase hover:bg-slate-700 transition-colors"
                       >
                        AI
                       </button>
                    </div>
                    <input 
                       type="date" 
                       value={filterDate}
                       onChange={(e) => setFilterDate(e.target.value)}
                       className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-3 py-2 outline-none focus:border-primary-500 w-full sm:w-auto"
                    />
                  </div>
                </div>
                
                <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden font-mono text-xs">
                  <div className="grid grid-cols-12 gap-4 p-3 border-b border-slate-800 text-slate-500 font-bold uppercase tracking-wider bg-slate-900/50">
                    <div className="col-span-1">Stat</div>
                    <div className="col-span-2">Time</div>
                    <div className="col-span-3">Action</div>
                    <div className="col-span-2">User</div>
                    <div className="col-span-4">Details</div>
                  </div>
                  <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                    {filteredLogs.map((log) => (
                      <div key={log.id} className="grid grid-cols-12 gap-4 p-3 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors items-center">
                        <div className="col-span-1 flex justify-center">
                           {log.status === 'success' && <span className="text-green-500"><ICONS.Check /></span>}
                           {log.status === 'warning' && <span className="text-amber-500"><ICONS.Shield /></span>}
                           {log.status === 'error' && <span className="text-red-500"><ICONS.X /></span>}
                        </div>
                        <div className="col-span-2 text-slate-400">{log.timestamp.toLocaleTimeString()}</div>
                        <div className="col-span-3 text-white font-medium">{log.action}</div>
                        <div className="col-span-2 text-primary-400 font-black">{log.user}</div>
                        <div className="col-span-4 text-slate-500 italic truncate">{log.details}</div>
                      </div>
                    ))}
                    {filteredLogs.length === 0 && (
                        <div className="p-8 text-center text-slate-600 uppercase tracking-widest italic">No matching transmissions in sector</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="max-w-xl">
                <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Wallet Configuration</h3>
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Wallet Address (USDT/BTC)</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={paymentAddress}
                        onChange={(e) => setPaymentAddress(e.target.value)}
                        disabled={!isEditingPayment}
                        className={`flex-1 bg-slate-950 border rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none transition-all
                          ${isEditingPayment ? 'border-primary-500 focus:ring-2 focus:ring-primary-500/20' : 'border-slate-800 opacity-70'}`}
                      />
                      {isEditingPayment ? (
                        <button onClick={handleSavePayment} className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-green-700">Save</button>
                      ) : (
                        <button onClick={() => setIsEditingPayment(true)} className="bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-slate-700 border border-slate-700">Edit</button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;