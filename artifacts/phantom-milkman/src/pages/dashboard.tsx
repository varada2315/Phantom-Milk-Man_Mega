import { useEffect } from "react";
import { useLocation } from "wouter";
import { getToken } from "@/lib/auth";
import { usePhantomReadings } from "@/hooks/use-phantom-api";
import { TopNav } from "@/components/layout/top-nav";
import { HeroReading } from "@/components/dashboard/hero-reading";
import { ReadingsTable } from "@/components/dashboard/readings-table";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  // Auth check
  useEffect(() => {
    if (!getToken()) {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data, isLoading, isError, error } = usePhantomReadings();

  if (!getToken()) return null;

  const readings = data?.readings || [];
  const latestReading = readings[0];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <TopNav />
      
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-1 text-sm">Live monitor for milk freshness and sensor metrics.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="h-[50vh] flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-medium">Fetching telemetry data...</p>
          </div>
        ) : isError ? (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center shadow-sm">
            <h3 className="text-lg font-bold text-red-600 mb-2">Connection Error</h3>
            <p className="text-red-500/80 text-sm">
              {error?.message || "Failed to retrieve telemetry data. Please check connection."}
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="space-y-8"
          >
            {latestReading ? (
              <section>
                <HeroReading reading={latestReading} />
              </section>
            ) : null}

            <section>
              <h3 className="text-lg font-display font-semibold text-foreground mb-4 px-1">Recent Readings</h3>
              <ReadingsTable readings={readings} />
            </section>
          </motion.div>
        )}
      </main>
    </div>
  );
}
