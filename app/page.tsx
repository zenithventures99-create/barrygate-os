"use client";

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import ColonyTable from '@/components/ColonyTable';
import WorkshopGrid from '@/components/WorkshopGrid';
import WorkforceStatus from '@/components/WorkforceStatus';
import ColonyForm from '@/components/ColonyForm';
import WorkshopForm from '@/components/WorkshopForm';

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard');
  
  const [colonies, setColonies] = useState([
    { name: "Alpha Sector", manager: "Ritesha", status: "Active", revenue: "$45k" },
    { name: "Beta Workshop", manager: "Sehaj", status: "Scaling", revenue: "$12k" },
  ]);

  const [workshops, setWorkshops] = useState([
    { id: "W1", unit: "Heavy Repair", crew: 8, load: "85%" },
    { id: "W2", unit: "Landscaping Ops", crew: 12, load: "40%" },
    { id: "W3", unit: "Home Maint.", crew: 5, load: "100%" },
  ]);

  const addColony = (newColony: any) => setColonies([...colonies, newColony]);
  const addWorkshop = (newWorkshop: any) => setWorkshops([...workshops, newWorkshop]);

  return (
    <main className="flex min-h-screen bg-black text-white">
      <Sidebar setView={setActiveView} currentView={activeView} />
      
      <div className="flex-1 overflow-y-auto pb-20 pt-10 px-10">
        <div className="max-w-4xl mx-auto">
          
          {activeView === 'dashboard' && (
            <>
              <header className="mb-12 border-b border-slate-900 pb-8">
                <h1 className="text-5xl font-black tracking-tighter uppercase italic">Legacy Agency</h1>
                <p className="text-blue-500 font-mono text-sm tracking-widest mt-2 uppercase">Command Level 1 // Secure</p>
              </header>
              <section className="mb-12"><ColonyTable data={colonies} /></section>
              <section className="mb-12"><WorkshopGrid data={workshops} /></section>
              <section><WorkforceStatus /></section>
            </>
          )}

          {activeView === 'colony' && (
            <>
              <header className="mb-12 border-b border-slate-900 pb-8 text-blue-600">
                <h1 className="text-5xl font-black tracking-tighter uppercase italic">Colony Manager</h1>
                <p className="text-slate-400 font-mono text-sm tracking-widest mt-2">REAL-TIME CLIENT INTAKE</p>
              </header>
              <ColonyForm onAdd={addColony} />
              <div className="mt-10"><ColonyTable data={colonies} /></div>
            </>
          )}

          {activeView === 'workshop' && (
            <>
              <header className="mb-12 border-b border-slate-900 pb-8 text-green-600">
                <h1 className="text-5xl font-black tracking-tighter uppercase italic">Workshop Owner</h1>
                <p className="text-slate-400 font-mono text-sm tracking-widest mt-2 uppercase">Asset & Crew Management</p>
              </header>
              <WorkshopForm onAdd={addWorkshop} />
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6">Active Units</h3>
                <WorkshopGrid data={workshops} />
              </div>
            </>
          )}

          {activeView === 'workforce' && (
            <>
              <header className="mb-12 border-b border-slate-900 pb-8 text-blue-600">
                <h1 className="text-5xl font-black tracking-tighter uppercase italic">Workforce AI</h1>
                <p className="text-slate-400 font-mono text-sm tracking-widest mt-2 uppercase">System Automation</p>
              </header>
              <WorkforceStatus />
            </>
          )}
        </div>
      </div>
    </main>
  );
}