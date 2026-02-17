
import React from 'react';
import { MachinePart } from '../types';

interface PartDetailsProps {
  part: MachinePart;
  onClose: () => void;
}

const PartDetails: React.FC<PartDetailsProps> = ({ part, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-end">
      <div 
        className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl h-full bg-white shadow-2xl overflow-y-auto animate-slide-left border-l-[12px] border-yellow-400">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-3 hover:bg-yellow-400 rounded-full transition-all group"
        >
          <svg className="w-8 h-8 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 md:p-16">
          <header className="mb-12">
            <p className="text-xs font-black uppercase tracking-[0.4em] text-yellow-500 mb-4">{part.type}</p>
            <h2 className="nike-heading text-4xl md:text-7xl leading-none mb-8 text-black">{part.name}</h2>
            <div className="flex flex-wrap gap-4">
              <span className="bg-black text-yellow-400 px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-sm">
                System Verified
              </span>
              <span className="bg-yellow-100 text-black px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-sm border border-yellow-200">
                Sync ID: {part.id.slice(0, 8)}
              </span>
            </div>
          </header>

          <section className="space-y-16">
            <div>
              <h3 className="font-black uppercase text-xs tracking-[0.3em] text-gray-400 mb-6 border-b border-gray-100 pb-2">Technical Specification</h3>
              <p className="text-2xl text-black leading-tight font-black">
                {part.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              <div>
                <h4 className="font-black uppercase text-[10px] tracking-widest text-yellow-600 mb-2">Base Material</h4>
                <p className="font-black text-xl text-black uppercase">{part.material}</p>
              </div>
              <div>
                <h4 className="font-black uppercase text-[10px] tracking-widest text-yellow-600 mb-2">Raw Composition</h4>
                <p className="font-black text-xl text-black uppercase">{part.rawMaterials}</p>
              </div>
              <div>
                <h4 className="font-black uppercase text-[10px] tracking-widest text-yellow-600 mb-2">Operational Units</h4>
                <p className="font-black text-xl text-black uppercase">{part.units}</p>
              </div>
              <div>
                <h4 className="font-black uppercase text-[10px] tracking-widest text-yellow-600 mb-2">Inventory Status</h4>
                <p className="font-black text-xl text-black uppercase">{part.status}</p>
              </div>
            </div>

            <div className="pt-8">
              <h3 className="font-black uppercase text-xs tracking-[0.3em] text-gray-400 mb-6 border-b border-gray-100 pb-2">Machine Context & Integration</h3>
              <div className="bg-black text-white rounded-xl p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 opacity-10 translate-x-16 -translate-y-16 rotate-45"></div>
                <p className="relative z-10 text-lg leading-relaxed font-bold italic text-yellow-400">
                  "{part.machineContext}"
                </p>
              </div>
            </div>

            <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="bg-black text-yellow-400 py-6 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-900 transition-all shadow-lg">
                Update Stock Level
              </button>
              <button className="bg-yellow-400 text-black py-6 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-yellow-500 transition-all shadow-lg border-2 border-black">
                Request Maintenance
              </button>
            </div>
            
            <p className="text-center text-[10px] font-black text-gray-400 tracking-widest uppercase pb-8">
              System Last Updated: {part.lastUpdated}
            </p>
          </section>
        </div>
      </div>

      <style>{`
        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slide-left 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        }
      `}</style>
    </div>
  );
};

export default PartDetails;
