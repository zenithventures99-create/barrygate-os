export default function WorkforceStatus() {
  const stats = [
    { label: "AI AUTOMATION RATE", value: "84%", color: "text-blue-500" },
    { label: "HUMAN TOUCH HOURS", value: "126h", color: "text-white" },
    { label: "SYSTEM EFFICIENCY", value: "92%", color: "text-green-500" },
  ];

  return (
    <div className="w-full max-w-4xl bg-slate-900/40 p-8 rounded-xl border border-slate-800 backdrop-blur-md">
      <h3 className="text-xs font-mono text-slate-500 uppercase tracking-[0.3em] mb-8">Workforce Leverage Metrics</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col border-l border-slate-800 pl-6">
            <span className="text-[10px] text-slate-500 font-bold uppercase mb-2">{s.label}</span>
            <span className={`text-4xl font-black tracking-tighter ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-10 p-4 bg-blue-900/10 border border-blue-900/30 rounded text-xs text-blue-400 font-mono italic">
        // AI is currently handling 1,200+ repetitive tasks across all Workshops.
      </div>
    </div>
  );
}