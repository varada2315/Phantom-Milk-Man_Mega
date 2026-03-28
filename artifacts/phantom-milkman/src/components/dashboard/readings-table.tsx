import { format } from "date-fns";
import type { ReadingRecord } from "@workspace/api-client-react/src/generated/api.schemas";
import { StatusBadge } from "./status-badge";
import { FileX } from "lucide-react";

export function ReadingsTable({ readings }: { readings: ReadingRecord[] }) {
  if (!readings || readings.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
          <FileX className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-display font-semibold text-foreground">No readings yet</h3>
        <p className="text-muted-foreground mt-1 text-sm max-w-sm">
          Awaiting data from the Phantom sensory array.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-slate-50 text-slate-500 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-semibold tracking-wider">Name</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Impedance (Ω)</th>
              <th className="px-6 py-4 font-semibold tracking-wider">Status</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Confidence</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">pH</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Temp (°C)</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Microbial</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {readings.map((reading, idx) => (
              <tr 
                key={reading.id} 
                className={`transition-colors ${idx === 0 ? 'bg-blue-50/50 hover:bg-blue-50/80' : 'hover:bg-slate-50/50'}`}
              >
                <td className="px-6 py-4 font-medium text-foreground whitespace-nowrap">
                  {reading.name}
                  {idx === 0 && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-100 text-blue-700">Latest</span>}
                </td>
                <td className="px-6 py-4 text-right font-mono font-medium text-foreground whitespace-nowrap">
                  {reading.impedance.toFixed(1)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={reading.status} size="sm" />
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap text-muted-foreground">
                  {reading.confidence}%
                </td>
                <td className="px-6 py-4 text-right font-mono text-muted-foreground whitespace-nowrap">
                  {reading.pH.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right font-mono text-muted-foreground whitespace-nowrap">
                  {reading.temperature.toFixed(1)}
                </td>
                <td className="px-6 py-4 text-right font-mono text-muted-foreground whitespace-nowrap">
                  {reading.microbial.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right text-muted-foreground whitespace-nowrap text-xs">
                  {format(new Date(reading.timestamp), "MMM d, HH:mm")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
