import { format } from "date-fns";
import type { ReadingRecord } from "@workspace/api-client-react/src/generated/api.schemas";
import { StatusBadge } from "./status-badge";
import { FileX } from "lucide-react";

export function ReadingsTable({ readings }: { readings: ReadingRecord[] }) {
  if (!readings || readings.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-secondary flex items-center justify-center border border-white/10">
          <FileX className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-display font-semibold text-white">No Readings Yet</h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Awaiting data from the Phantom sensory array. Ensure the Raspberry Pi is connected and transmitting.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-secondary/80 text-muted-foreground border-b border-white/10">
            <tr>
              <th className="px-6 py-4 font-semibold tracking-wider">Sample Name</th>
              <th className="px-6 py-4 font-semibold tracking-wider">Status</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Confidence</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">pH</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Temp (°C)</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Microbial (CFU)</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Impedance (Ω)</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {readings.map((reading) => (
              <tr 
                key={reading.id} 
                className="hover:bg-white/[0.02] transition-colors group"
              >
                <td className="px-6 py-4 font-medium text-foreground whitespace-nowrap">
                  {reading.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={reading.status} size="sm" />
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <span className="inline-flex items-center justify-end font-mono">
                    {reading.confidence}%
                  </span>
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
                <td className="px-6 py-4 text-right font-mono text-muted-foreground whitespace-nowrap">
                  {reading.impedance.toFixed(1)}
                </td>
                <td className="px-6 py-4 text-right text-muted-foreground whitespace-nowrap">
                  {format(new Date(reading.timestamp), "MMM d, HH:mm:ss")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
