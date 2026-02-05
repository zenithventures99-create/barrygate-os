export default function WorkshopGrid({ data }: { data: any[] }) {
  return (
    <div className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      {data.map((ws, index) => (
        <div key={index} className="bg-slate-900 border border-slate-800 p-6 rounded-lg hover:border-green-500 transition group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 bg-green-900/20 text-green-500 font-mono text-[10px]">SOLVENT</div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-mono text-green-500">{ws.id || `ASSET-${index + 1}`}</span>
          </div>
          <h4 className="text-white font-black text-xl uppercase italic group-hover:text-green-400 transition">{ws.unit}</h4>
          <div className="mt-6 flex justify-between items-end border-t border-slate-800 pt-4">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Valuation</p>
              <p className="text-white font-bold">{ws.valuation || "$1.2M"}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Mo. Cash Flow</p>
              <p className="text-green-400 font-black">{ws.revenue || "$40k"}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}