
import React, { useState } from 'react';
import { ICONS, AVAILABLE_CONTACTS } from '../constants';
import { User } from '../types';

interface GroupCreatorProps {
  onClose: () => void;
  onCreate: (name: string, members: User[]) => void;
}

const GroupCreator: React.FC<GroupCreatorProps> = ({ onClose, onCreate }) => {
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  const toggleMember = (id: string) => {
    setSelectedMembers(prev => prev.includes(id) ? prev.filter(mid => mid !== id) : [...prev, id]);
  };

  const handleCreate = () => {
    if (groupName && selectedMembers.length > 0) {
      const members = AVAILABLE_CONTACTS.filter(c => selectedMembers.includes(c.id));
      onCreate(groupName, members);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="w-full max-w-md bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-200">
        <div className="menu-gradient p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-all"><ICONS.X /></button>
          <h2 className="text-2xl font-racing font-black italic mb-2">ASSEMBLE CREW</h2>
          <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest">Building the ultimate team...</p>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Crew Name</label>
            <input 
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g. Toretto's Garage"
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-red-500 outline-none font-bold"
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Allies ({selectedMembers.length})</label>
            <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
              {AVAILABLE_CONTACTS.map(contact => (
                <button 
                  key={contact.id}
                  onClick={() => toggleMember(contact.id)}
                  className={`w-full p-3 rounded-2xl flex items-center justify-between transition-all border ${selectedMembers.includes(contact.id) ? 'bg-red-50 border-red-200' : 'bg-white border-slate-100 hover:border-slate-300'}`}
                >
                  <div className="flex items-center gap-3">
                    <img src={contact.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                    <span className="font-bold text-sm text-slate-800">{contact.name}</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${selectedMembers.includes(contact.id) ? 'bg-red-600 border-red-600 text-white' : 'border-slate-200'}`}>
                    {selectedMembers.includes(contact.id) && <ICONS.Check />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleCreate}
            disabled={!groupName || selectedMembers.length === 0}
            className="w-full py-5 bg-red-700 text-white rounded-[24px] font-black uppercase tracking-widest text-sm hover:bg-red-800 transition-all disabled:opacity-50 nitro-glow"
          >
            Start Mission
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupCreator;
