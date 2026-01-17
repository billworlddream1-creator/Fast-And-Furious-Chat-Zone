
import React from 'react';
import { ICONS } from '../constants';

interface PremiumPricingProps {
  onClose: () => void;
}

const PremiumPricing: React.FC<PremiumPricingProps> = ({ onClose }) => {
  const plans = [
    { 
      name: 'Drift Weekly', 
      price: '$2', 
      period: '/ week', 
      cta: 'Engage Nitro',
      features: ['Custom Nitro Themes', 'Priority Connections', 'Basic Badge'] 
    },
    { 
      name: 'Race Monthly', 
      price: '$5', 
      period: '/ month', 
      cta: 'Fuel Up Now',
      features: ['Cloud Exhaust Storage', 'Exclusive Emoji Nitrous', 'Custom Headers', 'No Ads'] 
    },
    { 
      name: 'Legend Yearly', 
      price: '$50', 
      period: '/ year', 
      cta: 'Become Legend',
      features: ['Family Lifetime Status', 'Ghost Mode Pro', 'Early Access Tuning', 'Zero Latency Video', 'VIP Support'] 
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 animate-in fade-in duration-500">
      <div className="w-full max-w-5xl bg-white rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(220,38,38,0.3)] flex flex-col md:flex-row border border-red-500/30">
        
        {/* Left Marketing Pillar */}
        <div className="md:w-1/3 menu-gradient p-12 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-40 -mt-40" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-400/10 rounded-full blur-2xl -ml-20 -mb-20" />
          
          <div className="z-10">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 nitro-glow animate-pulse">
              <span className="font-racing text-red-700 text-3xl font-black">FC</span>
            </div>
            <h2 className="text-5xl font-racing font-black italic mb-6 leading-none tracking-tighter">THE NITRO PROGRAM</h2>
            <div className="space-y-4">
              <p className="text-red-100 text-sm font-bold tracking-widest uppercase">High Performance Messaging.</p>
              <div className="h-1 w-20 bg-red-400 rounded-full" />
              <p className="text-red-200/80 text-xs leading-relaxed max-w-xs">Join the 1% of the crew that dominates the streets with exclusive features and prioritized bandwidth.</p>
            </div>
          </div>

          <button onClick={onClose} className="mt-12 text-white/50 hover:text-white flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-all hover:gap-4">
            <ICONS.X /> Back to Garage
          </button>
        </div>

        {/* Pricing Tiers */}
        <div className="flex-1 p-10 grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-50 relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_#94a3b8_1px,_transparent_1px)] bg-[length:24px_24px]" />
          
          {plans.map((plan, i) => (
            <div 
              key={plan.name} 
              className={`bg-white rounded-[32px] p-8 flex flex-col justify-between border-2 transition-all hover:-translate-y-2 relative z-10
                ${i === 2 
                  ? 'border-red-600 shadow-[0_20px_40px_rgba(220,38,38,0.15)] ring-4 ring-red-50' 
                  : 'border-slate-100 shadow-sm'}`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-black italic text-2xl text-slate-900 font-racing leading-none">{plan.name}</h3>
                  {i === 2 && (
                    <div className="bg-red-600 text-white text-[9px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider animate-bounce">
                      Best Value
                    </div>
                  )}
                </div>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black text-slate-900 tracking-tight">{plan.price}</span>
                  <span className="text-sm text-slate-400 font-bold tracking-wide uppercase">{plan.period}</span>
                </div>

                <div className="h-px bg-slate-100 w-full mb-8" />

                <ul className="space-y-4">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-[11px] font-bold text-slate-500 uppercase tracking-wide leading-tight">
                      <div className="text-red-600 shrink-0 mt-0.5"><ICONS.Check /></div> 
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full mt-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all transform active:scale-95
                ${i === 2 
                  ? 'bg-red-700 text-white shadow-lg hover:bg-red-800' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumPricing;
