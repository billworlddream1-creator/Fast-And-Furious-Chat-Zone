
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface VerifyAccountProps {
  onClose: () => void;
  onVerified: (info: string) => void;
}

const VerifyAccount: React.FC<VerifyAccountProps> = ({ onClose, onVerified }) => {
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [value, setValue] = useState('');
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [otp, setOtp] = useState('');

  const handleNext = () => {
    if (value.trim()) setStep('otp');
  };

  const handleVerify = () => {
    if (otp.length === 4) onVerified(value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in zoom-in-95 duration-200">
      <div className="w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-200">
        <div className="menu-gradient p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-all">
            <ICONS.X />
          </button>
          <h2 className="text-2xl font-racing font-black italic mb-2">VERIFY IDENTITY</h2>
          <p className="text-red-100 text-xs font-bold uppercase tracking-widest">Securing the garage...</p>
        </div>

        <div className="p-8">
          {step === 'input' ? (
            <div className="space-y-6">
              <div className="flex bg-slate-100 p-1 rounded-2xl">
                <button 
                  onClick={() => setMethod('phone')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${method === 'phone' ? 'bg-white shadow-md text-red-700' : 'text-slate-500'}`}
                >
                  Phone
                </button>
                <button 
                  onClick={() => setMethod('email')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${method === 'email' ? 'bg-white shadow-md text-red-700' : 'text-slate-500'}`}
                >
                  Email
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your {method}</label>
                <input 
                  type={method === 'email' ? 'email' : 'tel'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder={method === 'phone' ? '+1 (555) 000-0000' : 'dom@family.com'}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all font-bold text-slate-800"
                />
              </div>

              <button 
                onClick={handleNext}
                disabled={!value}
                className="w-full py-4 bg-red-700 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-800 transition-all disabled:opacity-50"
              >
                Send Code
              </button>
            </div>
          ) : (
            <div className="space-y-6 text-center">
              <div className="p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100 flex items-center gap-3">
                 <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0"><ICONS.Check /></div>
                 <p className="text-xs font-bold text-left">Check your {method}. We sent a 4-digit code to {value}.</p>
              </div>

              <div className="flex justify-center gap-3">
                {[...Array(4)].map((_, i) => (
                  <input 
                    key={i}
                    type="text"
                    maxLength={1}
                    className="w-14 h-16 bg-slate-50 border border-slate-200 rounded-2xl text-center text-2xl font-black focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all"
                    value={otp[i] || ''}
                    onChange={(e) => {
                      const newOtp = otp.split('');
                      newOtp[i] = e.target.value;
                      setOtp(newOtp.join(''));
                      if (e.target.value && e.target.nextSibling) {
                        (e.target.nextSibling as HTMLInputElement).focus();
                      }
                    }}
                  />
                ))}
              </div>

              <div className="space-y-4 pt-4">
                <button 
                  onClick={handleVerify}
                  className="w-full py-4 bg-red-700 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-800 transition-all"
                >
                  Verify Engine
                </button>
                <button onClick={() => setStep('input')} className="text-xs font-bold text-slate-400 hover:text-red-700 uppercase tracking-widest">Resend Code</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyAccount;
