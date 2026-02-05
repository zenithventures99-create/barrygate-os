import { Shield, Hammer, Users } from 'lucide-react';

export default function Sidebar({ setView, currentView }: any) {
  return (
    <aside className="h-screen w-64 bg-slate-900 text-white p-6 border-r border-slate-800 flex flex-col">
      <h2 
        onClick={() => setView('dashboard')} 
        className="text-xl font-bold mb-10 tracking-tighter text-blue-500 italic cursor-pointer hover:text-white transition"
      >
        BARRYGATE OS
      </h2>
      
      <nav className="space-y-6 flex-1">
        {/* Colony Manager Button */}
        <div 
          onClick={() => setView('colony')}
          className={`flex items-center gap-3 cursor-pointer transition font-medium ${currentView === 'colony' ? 'text-blue-400' : 'text-slate-300 hover:text-blue-400'}`}
        >
          <Shield size={20} /> <span>Colony Manager</span>
        </div>

        {/* Workshop Owner Button */}
        <div 
          onClick={() => setView('workshop')}
          className={`flex items-center gap-3 cursor-pointer transition font-medium ${currentView === 'workshop' ? 'text-blue-400' : 'text-slate-300 hover:text-blue-400'}`}
        >
          <Hammer size={20} /> <span>Workshop Owner</span>
        </div>

        {/* Workforce Button */}
        <div 
          onClick={() => setView('workforce')}
          className={`flex items-center gap-3 cursor-pointer transition font-medium ${currentView === 'workforce' ? 'text-blue-400' : 'text-slate-300 hover:text-blue-400'}`}
        >
          <Users size={20} /> <span>Workforce</span>
        </div>
      </nav>

      <div className="text-[10px] text-slate-500 font-mono italic border-t border-slate-800 pt-4">
        SYSTEM STATUS: SECURE
      </div>
    </aside>
  );
}