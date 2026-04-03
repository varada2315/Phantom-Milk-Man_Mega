import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Activity, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  FlaskConical, 
  Cpu, 
  Wifi, 
  BarChart3, 
  Users, 
  Factory, 
  ShoppingCart, 
  Microscope, 
  CheckCircle2,
  Radio,
  Monitor,
  Clock,
  XCircle,
  AlertTriangle
} from "lucide-react";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const LOGO = `${import.meta.env.BASE_URL}images/milkman-logo-v2.png`;

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Nav */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-100 bg-white sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <img src={LOGO} alt="Phantom Milkman Logo" className="w-10 h-10 object-contain" />
          <span className="font-display font-bold text-xl tracking-tight">
            <span className="text-black">Phantom</span>
            <span className="text-purple-600">: The Milk Man</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Login</Link>
          <Link href="/signup" className="text-sm font-medium bg-foreground text-background px-4 py-2 rounded-full hover:bg-foreground/90 transition-colors shadow-sm">
            Sign Up
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-20 pb-24 md:pt-32 md:pb-32 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 z-10">
            <motion.div initial="hidden" animate="visible" variants={fadeUpVariant}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-6 border border-purple-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
                </span>
                The smart alternative to MBRT testing
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                Milk quality,<br/>
                <span className="text-purple-600">instant.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Phantom replaces the slow, chemical-heavy MBRT test with real-time electrochemical impedance sensing and machine learning — delivering results in under a second, not hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="inline-flex justify-center items-center gap-2 bg-purple-600 text-white px-8 py-4 rounded-full font-medium hover:bg-purple-700 transition-all shadow-lg shadow-purple-200">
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
                src={`${import.meta.env.BASE_URL}images/hero-milk.png`}
                alt="IoT probe measuring milk freshness" 
                className="w-full h-auto rounded-3xl shadow-2xl mix-blend-multiply opacity-95 object-cover aspect-square md:aspect-[4/3] lg:aspect-square"
              />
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

        {/* Stats Banner */}
        <section className="w-full bg-slate-50 py-12 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-purple-600 mb-1">&lt; 1 sec</span>
                <span className="text-sm text-muted-foreground font-medium">vs. 3–6 hours for MBRT</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-purple-600 mb-1">99.2%</span>
                <span className="text-sm text-muted-foreground font-medium">ML model accuracy</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-purple-600 mb-1">No reagents</span>
                <span className="text-sm text-muted-foreground font-medium">Zero chemical waste</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-purple-600 mb-1">Continuous</span>
                <span className="text-sm text-muted-foreground font-medium">Live monitoring, 24/7</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* What is MBRT — The Problem */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-amber-200">The Old Way</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">What is the MBRT test — and why isn't it enough?</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
                The <strong>Methylene Blue Reduction Test (MBRT)</strong> has been the industry standard for estimating milk quality for decades. 
                It works by adding methylene blue dye to milk and timing how long bacteria take to decolorize it — the faster it fades, the more contaminated the milk.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-3 gap-6 mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.div variants={fadeUpVariant} className="bg-red-50 border border-red-100 p-6 rounded-2xl flex gap-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Takes 3–6 Hours</h3>
                  <p className="text-sm text-muted-foreground">Results come long after the milk has already moved through the supply chain — making contamination prevention nearly impossible.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Destroys the Sample</h3>
                  <p className="text-sm text-muted-foreground">The chemical dye makes the milk unusable after testing. You can't re-test and can't monitor the same batch continuously.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-orange-50 border border-orange-100 p-6 rounded-2xl flex gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
                  <XCircle className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Requires Skilled Lab Work</h3>
                  <p className="text-sm text-muted-foreground">Manual incubation and visual interpretation introduce human error and are unsuitable for field or real-time use.</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Comparison Table */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
              className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
            >
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-6 py-4 font-semibold text-foreground w-1/3">Feature</th>
                    <th className="px-6 py-4 font-semibold text-amber-600 text-center">MBRT Test</th>
                    <th className="px-6 py-4 font-semibold text-purple-600 text-center bg-purple-50">Phantom System</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ["Time to result", "3–6 hours", "< 1 second"],
                    ["Sample usability after test", "Destroyed", "Unaffected"],
                    ["Continuous monitoring", "Not possible", "24/7 live"],
                    ["Chemical reagents needed", "Yes (methylene blue)", "None"],
                    ["Skill required", "Trained lab technician", "Automated"],
                    ["Result type", "Qualitative (pass/fail)", "Quantitative + ML confidence"],
                    ["Scalability", "One sample at a time", "Multiple units simultaneously"],
                  ].map(([feature, mbrt, phantom], i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground">{feature}</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">{mbrt}</td>
                      <td className="px-6 py-4 text-center font-semibold text-purple-700 bg-purple-50/50">{phantom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
              className="text-center mb-16"
            >
              <span className="inline-block bg-purple-100 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-purple-200">The Phantom Way</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How Phantom Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Electrochemical sensing + machine learning, replacing hours of lab work with instant answers.</p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 font-bold text-xl">1</div>
                <div className="mb-4"><Cpu className="w-7 h-7 text-blue-600 mx-auto" /></div>
                <h3 className="text-xl font-bold mb-3">Electrode Sensing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Stainless steel electrodes immersed in the milk measure its electrical impedance at 1kHz — no dyes, no chemicals, no sample destruction.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600 font-bold text-xl">2</div>
                <div className="mb-4"><Wifi className="w-7 h-7 text-purple-600 mx-auto" /></div>
                <h3 className="text-xl font-bold mb-3">Raspberry Pi Ingestion</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">The onboard Raspberry Pi collects sensor readings (impedance, pH, temperature, microbial count) and transmits them to the cloud in real time.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary font-bold text-xl">3</div>
                <div className="mb-4"><BrainCircuit className="w-7 h-7 text-primary mx-auto" /></div>
                <h3 className="text-xl font-bold mb-3">ML Classification</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Our trained Random Forest model analyses the data and returns a freshness verdict — Fresh, Borderline, or Spoiled — with a confidence score, in under a second.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* The Science */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-16">
            <motion.div 
              className="flex-1"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/milk-quality.png`}
                alt="Fresh vs Spoiled Milk Science"
                className="w-full h-auto rounded-3xl shadow-lg border border-slate-200"
              />
            </motion.div>

            <motion.div 
              className="flex-1 space-y-6"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center shadow-sm border border-purple-100 mb-6 text-purple-600">
                <Microscope className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">The Science Behind Impedance</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Just like MBRT measures bacterial activity indirectly — via the reduction of dye — Phantom measures it directly through its effect on electrical properties. As bacteria multiply in milk, they metabolize lactose into lactic acid, releasing ions that increase the milk's conductivity.
                </p>
                <p>
                  By passing a safe, low-voltage 1kHz AC current through the milk, Phantom continuously tracks this ionic shift as electrical impedance — no dyes required, no waiting.
                </p>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 mt-4">
                <div className="flex-1 text-center">
                  <span className="block text-green-600 font-bold text-xl">Higher Impedance</span>
                  <span className="text-sm font-medium text-muted-foreground">Fewer bacteria → Fresher milk</span>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div className="flex-1 text-center">
                  <span className="block text-red-500 font-bold text-xl">Lower Impedance</span>
                  <span className="text-sm font-medium text-muted-foreground">More bacteria → Spoiled milk</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-slate-50 border-y border-slate-200 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Complete freshness intelligence</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Multi-parameter sensing and machine learning give you what the MBRT test never could — continuous, confident, instant dairy quality data.</p>
            </motion.div>
            
            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">How it Works</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex gap-3">
                    <div className="mt-1"><Zap className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">Electrical impedance measured continuously at 1kHz.</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-1"><Microscope className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">Ionic changes from bacterial growth are tracked in real time.</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-1"><BrainCircuit className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">ML model instantly flags spoilage with confidence score.</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Core Features</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center gap-3"><Activity className="w-4 h-4 text-purple-600" /> <span className="text-sm">Real-time impedance detection</span></li>
                  <li className="flex items-center gap-3"><BrainCircuit className="w-4 h-4 text-purple-600" /> <span className="text-sm">ML-driven status prediction</span></li>
                  <li className="flex items-center gap-3"><Radio className="w-4 h-4 text-purple-600" /> <span className="text-sm">IoT-based sensor array</span></li>
                  <li className="flex items-center gap-3"><Monitor className="w-4 h-4 text-purple-600" /> <span className="text-sm">Live telemetry dashboard</span></li>
                </ul>
              </motion.div>
              
              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Key Benefits</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">Eliminate the wait — results in seconds, not hours.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">No reagents, no lab, no sample destruction.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">Continuous monitoring — catch spoilage as it begins.</span></li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Who Uses Phantom?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Built for scale across the entire dairy supply chain.</p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-6"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-600">
                  <Factory className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Dairy Production Units</h3>
                <p className="text-sm text-muted-foreground">Monitor large batches before distribution. Replace slow MBRT checks with instant, automated quality gates.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center mb-6 text-purple-600">
                  <ShoppingCart className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Retail & Cold Chain</h3>
                <p className="text-sm text-muted-foreground">Verify freshness at the point of sale and during transit — something MBRT can never do in the field.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-6 text-indigo-600">
                  <FlaskConical className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Research Laboratories</h3>
                <p className="text-sm text-muted-foreground">Analyze milk degradation patterns, validate preservation techniques, and benchmark against traditional MBRT results.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Tech Specs */}
        <section className="py-24 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div 
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold">Technical Specifications</h2>
            </motion.div>

            <motion.div 
              className="grid sm:grid-cols-2 gap-4"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              {[
                { label: "Sensing Frequency", value: "1kHz" },
                { label: "Method", value: "Electrochemical Impedance Spectroscopy (EIS)" },
                { label: "Hardware", value: "Raspberry Pi + electrode array" },
                { label: "Response Time", value: "< 1 second (vs. 3–6 hrs for MBRT)" },
                { label: "Parameters", value: "Impedance, pH, Temperature, Microbial" },
                { label: "ML Model", value: "Random Forest Classifier" },
                { label: "Accuracy", value: "99.2%" },
                { label: "Interface", value: "REST API + Live Dashboard" }
              ].map((spec, i) => (
                <motion.div key={i} variants={fadeUpVariant} className="flex flex-col p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{spec.label}</span>
                  <span className="text-foreground font-medium">{spec.value}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-purple-600 text-white py-24 px-6 text-center">
          <motion.div 
            className="max-w-3xl mx-auto space-y-8"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Move beyond the MBRT test.</h2>
            <p className="text-xl text-white/80 font-medium max-w-xl mx-auto">
              Join operators using Phantom to get instant, continuous, chemical-free milk quality analysis.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link href="/signup" className="inline-flex justify-center items-center bg-white text-purple-600 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Create Account
              </Link>
              <Link href="/login" className="inline-flex justify-center items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
                Operator Login
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground py-12 px-6 border-t border-slate-800 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="Phantom Milkman Logo" className="w-9 h-9 object-contain" />
            <span className="font-display font-bold text-xl">
              <span className="text-white">Phantom</span>
              <span className="text-purple-400">: The Milk Man</span>
            </span>
          </div>
          <p className="text-sm text-center md:text-right">
            The AI-powered alternative to the MBRT test. Real-time milk quality monitoring.<br/>
            <span className="text-slate-500">© 2026 Phantom Dairy Intelligence. All rights reserved.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
