"use client";
import { useState } from 'react';

export default function ColonyForm({ onAdd }: { onAdd: Function }) {
  const [formData, setFormData] = useState({
    name: '',
    manager: '',
    revenue: '',
    status: 'Discovery'
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.name) return;
    onAdd(formData); // Sends data to the main dashboard
    setFormData({ name: '', manager: '', revenue: '', status: 'Discovery' }); // Resets form
  };

  return (
    <div className="w-full max-w-4xl mt-10 bg-slate-900/80 p-8 rounded-xl border border-blue-900/50 shadow-2xl">
      <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Register New Colony</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Colony Name</label>
          <input 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            type="text" placeholder="e.g. Gamma Outpost" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-blue-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Lead Manager</label>
          <input 
            value={formData.manager}
            onChange={(e) => setFormData({...formData, manager: e.target.value})}
            type="text" placeholder="Manager Name" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-blue-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Projected Revenue</label>
          <input 
            value={formData.revenue}
            onChange={(e) => setFormData({...formData, revenue: e.target.value})}
            type="text" placeholder="$0.00" 
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-blue-600 outline-none" 
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Status</label>
          <select 
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
            className="bg-black border border-slate-800 p-3 rounded text-white focus:border-blue-600 outline-none"
          >
            <option>Discovery</option>
            <option>Active</option>
            <option>Scaling</option>
          </select>
        </div>
        <button type="submit" className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded transition uppercase tracking-tighter">
          Initialize Asset
        </button>
      </form>
    </div>
  );
}