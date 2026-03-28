import { useEffect } from "react";
import { useLocation } from "wouter";
import { getToken } from "@/lib/auth";
import { usePhantomReadings } from "@/hooks/use-phantom-api";
import { TopNav } from "@/components/layout/top-nav";
import { HeroReading } from "@/components/dashboard/hero-reading";
import { ReadingsTable } from "@/components/dashboard/readings-table";
import { Loader2, Database } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  // Auth check
  useEffect(() => {
    if (!getToken()) {
      setLocation("/");
    }
  }, [setLocation]);

  const { data, isLoading, isError, error } = usePhantomReadings();

  // If redirecting, render nothing to avoid flash
  if (!getToken()) return null;

  const readings = data?.readings || [];
  const latestReading = readings[0]; // Assuming API sorts by latest first

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
        
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Telemetry Overview</h1>
            <p className="text-muted-foreground mt-1">Real-time milk quality analysis from the sensor array.</p>
          </div>
          
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-secondary/50 border border-white/5">
            <Database className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white">
              Total Records: <span className="text-primary ml-1">{data?.total || 0}</span>
            </span>
          </div>
        </div>

        {isLoading ? (
          <div className="h-[60vh] flex flex-col items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
              <Loader2 className="w-12 h-12 text-primary animate-spin relative z-10" />
            </div>
            <p className="mt-4 text-muted-foreground font-medium tracking-wide animate-pulse">Syncing with array...</p>
          </div>
        ) : isError ? (
          <div className="glass-card rounded-2xl p-8 border-destructive/20 bg-destructive/5 text-center">
            <h3 className="text-xl font-bold text-destructive mb-2">Connection Severed</h3>
            <p className="text-muted-foreground">
              {error?.message || "Failed to retrieve telemetry data. Please check connection and authentication status."}
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="space-y-8"
          >
            {/* Hero Section */}
            {latestReading ? (
              <section>
                <HeroReading reading={latestReading} />
              </section>
            ) : null}

            {/* Table Section */}
            <section>
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-xl font-display font-semibold text-white">Historical Data log</h3>
              </div>
              <ReadingsTable readings={readings} />
            </section>
          </motion.div>
        )}
      </main>
    </div>
  );
}
