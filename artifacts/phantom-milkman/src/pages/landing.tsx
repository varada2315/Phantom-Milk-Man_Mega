import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Activity, BrainCircuit, ShieldCheck, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Nav */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-100 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/phantom-logo.png`} alt="Phantom Logo" className="w-8 h-8 rounded-lg" />
          <span className="font-display font-bold text-xl tracking-tight">Phantom</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Login</Link>
          <Link href="/signup" className="text-sm font-medium bg-foreground text-background px-4 py-2 rounded-full hover:bg-foreground/90 transition-colors shadow-sm">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="relative overflow-hidden px-6 pt-20 pb-24 md:pt-32 md:pb-32 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Live sensing active
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                AI-powered milk freshness detection.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Phantom uses advanced electrode-based impedance measurement at 1kHz, paired with cutting-edge machine learning models, to detect milk spoilage in real-time before it becomes a problem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="inline-flex justify-center items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/login" className="inline-flex justify-center items-center gap-2 bg-white border border-slate-200 text-foreground px-8 py-4 rounded-full font-medium hover:bg-slate-50 transition-all shadow-sm">
                  Operator Login
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <img 
                src={`${import.meta.env.BASE_URL}images/login-bg.png`} 
                alt="Abstract decorative" 
                className="w-full h-auto rounded-3xl shadow-2xl mix-blend-multiply opacity-90"
              />
              {/* Floating element */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Latest Reading</p>
                  <p className="text-xl font-bold font-display text-foreground">245.3 Ω <span className="text-sm font-normal text-green-600 bg-green-50 px-2 py-0.5 rounded-full ml-1">Fresh</span></p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-white py-24 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Complete freshness intelligence</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Our multi-modal approach combining hardware sensing and machine learning gives you unprecedented insight into dairy quality.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">How it Works</h3>
                <p className="text-muted-foreground leading-relaxed">Electrical impedance is continuously measured at 1kHz. Changes in ionic concentration due to bacterial growth alter the impedance, which our ML model analyzes instantly.</p>
              </div>
              
              <div className="bg-background p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-indigo-100 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Core Features</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Real-time impedance detection</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> ML-driven status prediction</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> IoT-based sensor array</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Live telemetry dashboard</li>
                </ul>
              </div>
              
              <div className="bg-background p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Key Benefits</h3>
                <p className="text-muted-foreground leading-relaxed">Guarantee safe consumption, establish smart monitoring pipelines, and receive instant alerts before spoilage reaches critical levels. Reduce waste and ensure quality.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
