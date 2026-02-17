
import React from 'react';
import { MachinePart } from '../types';

interface InventoryDashboardProps {
  inventory: MachinePart[];
  onSelectPart: (part: MachinePart) => void;
}

const InventoryDashboard: React.FC<InventoryDashboardProps> = ({ inventory, onSelectPart }) => {
  return (
    <div className="w-full overflow-x-auto bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-black text-yellow-400">
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Machine Name</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Type</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Material</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Units</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Last Update</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Status</th>
            <th className="py-5 px-6 uppercase text-[10px] font-black tracking-[0.2em]">Action</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((part) => (
            <tr 
              key={part.id} 
              className="border-b border-gray-100 hover:bg-yellow-50 transition-colors cursor-pointer group"
              onClick={() => onSelectPart(part)}
            >
              <td className="py-6 px-6 font-black text-xl text-black">{part.name}</td>
              <td className="py-6 px-6 text-gray-600 font-bold uppercase text-xs">{part.type}</td>
              <td className="py-6 px-6 text-gray-500 font-medium">{part.material}</td>
              <td className="py-6 px-6 text-gray-500 font-medium tracking-widest">{part.units}</td>
              <td className="py-6 px-6 text-gray-400 text-[10px] font-bold uppercase">{part.lastUpdated}</td>
              <td className="py-6 px-6">
                <span className={`
                  px-3 py-1 rounded-sm text-[9px] font-black uppercase tracking-widest border
                  ${part.status === 'In Stock' ? 'bg-black text-yellow-400 border-black' : 'bg-red-600 text-white border-red-600'}
                `}>
                  {part.status}
                </span>
              </td>
              <td className="py-6 px-6">
                <button className="text-black font-black uppercase text-xs border-b-2 border-transparent group-hover:border-black transition-all">
                  Inspect
                </button>
              </td>
            </tr>
          ))}
          {inventory.length === 0 && (
            <tr>
              <td colSpan={7} className="py-32 text-center text-gray-300 uppercase font-black tracking-[0.3em] text-xl">
                System Awaiting Input
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryDashboard;
