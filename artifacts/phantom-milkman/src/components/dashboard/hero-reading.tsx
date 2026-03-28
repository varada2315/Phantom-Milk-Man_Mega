import { motion, AnimatePresence } from "framer-motion";
import { Activity, Thermometer, Droplet, Zap, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import type { ReadingRecord } from "@workspace/api-client-react/src/generated/api.schemas";
import { StatusBadge } from "./status-badge";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function HeroReading({ reading }: { reading: ReadingRecord }) {
  // Determine color theme based on status
  const normalized = reading.status?.toLowerCase() || "";
  let themeColor = "var(--primary)";
  if (normalized.includes("fresh")) themeColor = "var(--fresh)";
  if (normalized.includes("margin")) themeColor = "var(--marginal)";
  if (normalized.includes("spoil")) themeColor = "var(--spoiled)";

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={reading.id}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
        className="relative overflow-hidden rounded-3xl glass-panel group"
        style={
          {
            "--theme-glow": themeColor,
          } as React.CSSProperties
        }
      >
        {/* Animated Background Gradient */}
        <div 
          className="absolute -inset-[100%] opacity-20 group-hover:opacity-30 transition-opacity duration-1000"
          style={{
            background: `radial-gradient(circle at 50% 50%, hsl(var(--theme-glow)) 0%, transparent 50%)`,
          }}
        />

        <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-stretch">
          
          {/* Left Column: Core Identity */}
          <div className="flex-1 flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Latest Analysis</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 tracking-tight">
              {reading.name}
            </h2>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
              <StatusBadge status={reading.status} size="lg" />
              <div className="h-6 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-2 text-muted-foreground">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-lg font-medium">{reading.confidence}% Confidence</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Recorded at {format(new Date(reading.timestamp), "MMM d, yyyy • HH:mm:ss")}
            </p>
          </div>

          {/* Right Column: Sensor Metrics Grid */}
          <div className="w-full lg:w-[500px] grid grid-cols-2 gap-4">
            <MetricCard 
              icon={<Droplet className="w-5 h-5 text-blue-400" />}
              label="pH Level"
              value={reading.pH.toFixed(2)}
              unit="pH"
            />
            <MetricCard 
              icon={<Thermometer className="w-5 h-5 text-red-400" />}
              label="Temperature"
              value={reading.temperature.toFixed(1)}
              unit="°C"
            />
            <MetricCard 
              icon={<Activity className="w-5 h-5 text-purple-400" />}
              label="Microbial Count"
              value={reading.microbial.toLocaleString()}
              unit="CFU/ml"
            />
            <MetricCard 
              icon={<Zap className="w-5 h-5 text-yellow-400" />}
              label="Impedance"
              value={reading.impedance.toFixed(1)}
              unit="Ω"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function MetricCard({ icon, label, value, unit }: { icon: React.ReactNode; label: string; value: string | number; unit: string }) {
  return (
    <div className="bg-secondary/50 backdrop-blur border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:bg-secondary transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-xl bg-background border border-white/5 shadow-inner">
          {icon}
        </div>
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-display font-bold text-white tracking-tight">{value}</span>
        <span className="text-sm font-medium text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
