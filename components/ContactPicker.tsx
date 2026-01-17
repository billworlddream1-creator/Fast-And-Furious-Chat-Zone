
import React, { useState } from 'react';
import { AVAILABLE_CONTACTS, ICONS } from '../constants';
import { User } from '../types';

interface ContactPickerProps {
  onSelect: (user: User) => void;
  onClose: () => void;
}

const ContactPicker: React.FC<ContactPickerProps> = ({ onSelect, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = AVAILABLE_CONTACTS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Simple regex for basic phone number format (7-15 digits, allowing + - space)
  const isPhoneNumber = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(searchTerm);
  const showInviteOption = isPhoneNumber && filteredContacts.length === 0;

  const handleInvite = () => {
    // In a real app, this would trigger an SMS or backend invite trigger
    alert(`Recruitment transmission sent to secure frequency: ${searchTerm}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-200">
        <div className="menu-gradient p-6 flex items-center justify-between text-white">
          <h2 className="text-xl font-racing font-black italic tracking-tight">ADD NEW FAMILY</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <ICONS.X />
          </button>
        </div>
        
        <div className="p-4 border-b border-slate-100 bg-white">
           <div className="relative">
             <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
               <ICONS.Search />
             </div>
             <input 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               placeholder="Search name or enter phone number..."
               className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all"
               autoFocus
             />
           </div>
        </div>

        <div className="p-4 bg-pink-50 max-h-[50vh] overflow-y-auto custom-scrollbar">
          <div className="space-y-2">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => onSelect(contact)}
                className="w-full p-4 flex items-center gap-4 bg-white rounded-2xl hover:bg-pink-100 transition-all border border-pink-200 group text-left animate-in fade-in slide-in-from-bottom-2"
              >
                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{contact.name}</h3>
                  <p className="text-xs text-gray-500 italic">"{contact.status}"</p>
                </div>
                <div className="text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ICONS.Plus />
                </div>
              </button>
            ))}

            {filteredContacts.length === 0 && !showInviteOption && (
              <div className="text-center py-8 opacity-50">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No crew members found</p>
              </div>
            )}

            {showInviteOption && (
              <div className="text-center p-6 bg-white rounded-2xl border-2 border-dashed border-pink-200 animate-in zoom-in-95">
                 <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                   <ICONS.UserPlus />
                 </div>
                 <p className="text-xs font-bold text-slate-700 mb-1">Unknown Frequency</p>
                 <p className="text-[10px] text-slate-400 mb-4">This number isn't on the FC Zone secure network.</p>
                 <button 
                   onClick={handleInvite}
                   className="px-6 py-2 bg-pink-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200"
                 >
                   Send Crew Invite
                 </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="p-6 bg-white border-t border-pink-100 flex justify-center">
          <p className="text-[10px] text-pink-300 font-black uppercase tracking-[0.2em]">Select an ally to continue the mission</p>
        </div>
      </div>
    </div>
  );
};

export default ContactPicker;
