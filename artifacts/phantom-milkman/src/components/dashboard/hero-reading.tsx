import { motion } from "framer-motion";
import { Activity, ShieldCheck, Clock, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { format } from "date-fns";
import type { ReadingRecord } from "@workspace/api-client-react/src/generated/api.schemas";
import { StatusBadge } from "./status-badge";

export function HeroReading({ reading }: { reading: ReadingRecord }) {
  // Impendence Progress Bar calculation
  // Assume range 50-350 Ohms. 50 = 0% (Spoiled), 350 = 100% (Fresh)
  const MIN_IMPEDANCE = 50;
  const MAX_IMPEDANCE = 350;
  const impedancePercent = Math.max(0, Math.min(100, ((reading.impedance - MIN_IMPEDANCE) / (MAX_IMPEDANCE - MIN_IMPEDANCE)) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 overflow-hidden"
    >
      <div className="p-8 md:p-10 flex flex-col items-center text-center">
        
        <div className="w-full flex justify-between items-center mb-6">
          <div className="flex flex-col items-start text-left">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Latest Reading</span>
            <span className="font-semibold text-foreground">{reading.name}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <Clock className="w-4 h-4" />
            {format(new Date(reading.timestamp), "MMM d, yyyy • HH:mm:ss")}
          </div>
        </div>

        {/* Huge Impedance Display */}
        <div className="mb-4">
          <h2 className="text-7xl md:text-8xl font-display font-bold text-foreground tracking-tighter">
            {reading.impedance.toFixed(1)} <span className="text-4xl md:text-5xl text-muted-foreground font-medium">Ω</span>
          </h2>
        </div>

        {/* Status & Confidence */}
        <div className="flex flex-col items-center gap-3 mb-10">
          <StatusBadge status={reading.status} size="lg" className="shadow-sm" />
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>{reading.confidence}% Confidence Match</span>
          </div>
        </div>

        {/* Freshness Indicator Bar */}
        <div className="w-full max-w-2xl mb-12">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-red-500 flex items-center gap-1"><XCircle className="w-4 h-4" /> Spoiled</span>
            <span className="text-amber-500 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Borderline</span>
            <span className="text-green-500 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Fresh</span>
          </div>
          <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex relative">
            {/* The background gradient representing the full spectrum */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-red-500 via-amber-400 to-green-500 opacity-20" />
            
            {/* The filled portion representing current status */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${impedancePercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-green-500 shadow-sm relative"
            >
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50" />
            </motion.div>
          </div>
        </div>

        {/* Secondary Metrics */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 w-full">
          <MetricChip label="pH Level" value={reading.pH.toFixed(2)} unit="" />
          <MetricChip label="Temperature" value={reading.temperature.toFixed(1)} unit="°C" />
          <MetricChip label="Microbial Count" value={reading.microbial.toLocaleString()} unit="CFU/ml" />
          <MetricChip label="Impedance" value={reading.impedance.toFixed(1)} unit="Ω" />
        </div>

        <p className="mt-8 text-sm italic text-muted-foreground">
          Milk freshness is determined using impedance-based sensing at 1kHz.
        </p>
      </div>
    </motion.div>
  );
}

function MetricChip({ label, value, unit }: { label: string; value: string | number; unit: string }) {
  return (
    <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full shadow-sm">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <div className="h-3 w-px bg-slate-200" />
      <span className="text-sm font-semibold text-foreground">
        {value} <span className="text-muted-foreground font-medium">{unit}</span>
      </span>
    </div>
  );
}
