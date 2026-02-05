export default function ColonyTable({ data }: { data: any[] }) {
  return (
    <div className="w-full max-w-4xl bg-slate-900/50 p-6 rounded-xl border border-slate-800">
      <h3 className="text-xl font-bold text-white mb-4">Active Colonies</h3>
      <table className="w-full text-left text-slate-300">
        <thead className="text-slate-500 uppercase text-xs border-b border-slate-800">
          <tr>
            <th className="pb-3">Colony Name</th>
            <th className="pb-3">Lead Manager</th>
            <th className="pb-3">Revenue</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map((col, index) => (
            <tr key={index} className="hover:bg-slate-800/30 transition">
              <td className="py-4 font-semibold text-white">{col.name}</td>
              <td className="py-4">{col.manager}</td>
              <td className="py-4 text-blue-400">{col.revenue}</td>
              <td className="py-4">
                <span className="px-2 py-1 bg-blue-900/40 text-blue-300 rounded text-xs">
                  {col.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}