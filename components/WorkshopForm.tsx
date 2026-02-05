"use client";
import { useState } from 'react';

export default function WorkshopForm({ onAdd }: { onAdd: Function }) {
  const [formData, setFormData] = useState({
    unit: '',
    valuation: '',
    revenue: '',
    id: ''
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.unit) return;
    onAdd(formData);
    setFormData({ unit: '', valuation: '', revenue: '', id: '' });
  };

  return (
    <div className="w-full max-w-4xl mt-10 bg-slate-900/80 p-8 rounded-xl border border-green-900/30 shadow-2xl">
      <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-green-500">Deploy Cash-Flow Asset</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Asset Unit Name</label>
          <input 
            value={formData.unit}
            onChange={(e) => setFormData({...formData, unit: e.target.value})}
            type="text" placeholder="e.g. Industrial Maintenance" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-green-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Unit Valuation</label>
          <input 
            value={formData.valuation}
            onChange={(e) => setFormData({...formData, valuation: e.target.value})}
            type="text" placeholder="e.g. $2.4M" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-green-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Monthly Cash Flow</label>
          <input 
            value={formData.revenue}
            onChange={(e) => setFormData({...formData, revenue: e.target.value})}
            type="text" placeholder="e.g. $80k" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-green-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Asset ID</label>
          <input 
            value={formData.id}
            onChange={(e) => setFormData({...formData, id: e.target.value})}
            type="text" placeholder="e.g. ASSET-04" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-green-600 outline-none" 
          />
        </div>
        <button type="submit" className="md:col-span-2 bg-green-700 hover:bg-green-600 text-white font-bold py-4 rounded transition uppercase tracking-tighter shadow-lg shadow-green-900/20">
          Initialize Cash Flow Stream
        </button>
      </form>
    </div>
  );
}