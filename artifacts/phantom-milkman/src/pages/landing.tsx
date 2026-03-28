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
  Milk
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

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Nav */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-100 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-black flex items-center justify-center shadow-md">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="9" cy="4" r="2.2" fill="white"/>
              {/* Body */}
              <path d="M5.5 14.5C5.5 11.5 6.5 9 9 9C11.5 9 12.5 11.5 12.5 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Legs */}
              <path d="M6.5 14.5L5.5 20M11.5 14.5L12.5 20" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Arm holding bottle */}
              <path d="M12 11.5L15 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Bottle body */}
              <rect x="15" y="8" width="3.5" height="6" rx="1" fill="white"/>
              {/* Bottle neck */}
              <rect x="15.8" y="5.5" width="1.9" height="2.5" rx="0.5" fill="white"/>
              {/* Bottle cap */}
              <rect x="15.5" y="4.8" width="2.5" height="1" rx="0.3" fill="rgba(255,255,255,0.7)"/>
            </svg>
          </div>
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
                src={`${import.meta.env.BASE_URL}images/hero-milk.png`} 
                alt="IoT probe measuring milk freshness" 
                className="w-full h-auto rounded-3xl shadow-2xl mix-blend-multiply opacity-95 object-cover aspect-square md:aspect-[4/3] lg:aspect-square"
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

        {/* Stats Banner */}
        <section className="w-full bg-slate-50 py-12 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-200 text-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-primary mb-1">&lt; 1 Second</span>
                <span className="text-sm text-muted-foreground font-medium">Detection speed</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-primary mb-1">99.2%</span>
                <span className="text-sm text-muted-foreground font-medium">ML accuracy</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-primary mb-1">1kHz</span>
                <span className="text-sm text-muted-foreground font-medium">Sensing frequency</span>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
                <span className="text-3xl font-bold font-display text-primary mb-1">3 Parameters</span>
                <span className="text-sm text-muted-foreground font-medium">pH, Temp, Microbial</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How Phantom Detects Spoilage</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">A simple yet profound process combining advanced hardware and machine intelligence.</p>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                className="flex-1 space-y-10"
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              >
                <motion.div variants={fadeUpVariant} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Cpu className="w-5 h-5 text-blue-600"/> Electrode Insertion</h3>
                    <p className="text-muted-foreground">Stainless steel electrodes are directly immersed in the milk storage unit, creating a reliable sensing circuit.</p>
                  </div>
                </motion.div>
                
                <motion.div variants={fadeUpVariant} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold text-lg">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Zap className="w-5 h-5 text-primary"/> 1kHz Impedance Scan</h3>
                    <p className="text-muted-foreground">An AC current at 1kHz measures the electrical resistance. As milk spoils, its ionic composition changes the impedance.</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeUpVariant} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-lg">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><BrainCircuit className="w-5 h-5 text-purple-600"/> ML Analysis</h3>
                    <p className="text-muted-foreground">Our trained machine learning model analyzes the impedance signature to classify freshness in under a second.</p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div 
                className="flex-1"
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
              >
                <img 
                  src={`${import.meta.env.BASE_URL}images/impedance-sensor.png`} 
                  alt="Impedance Sensor Concept" 
                  className="w-full h-auto rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-slate-100 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* The Science */}
        <section className="py-24 bg-slate-50 border-y border-slate-200">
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
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-6 text-primary">
                <Microscope className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">Why Impedance?</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  As milk begins to spoil, naturally occurring bacteria metabolize lactose into lactic acid. This process fundamentally changes the ionic composition of the liquid.
                </p>
                <p>
                  These newly formed ions increase the electrical conductivity of the milk. By passing a safe, low-voltage 1kHz alternating current through the milk, we can measure its resistance (impedance).
                </p>
                <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 mt-6">
                  <div className="flex-1 text-center">
                    <span className="block text-green-600 font-bold text-xl">Higher Impedance</span>
                    <span className="text-sm font-medium">Fresher Milk</span>
                  </div>
                  <div className="w-px h-12 bg-slate-200"></div>
                  <div className="flex-1 text-center">
                    <span className="block text-red-500 font-bold text-xl">Lower Impedance</span>
                    <span className="text-sm font-medium">Spoiled Milk</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Complete freshness intelligence</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Our multi-modal approach combining hardware sensing and machine learning gives you unprecedented insight into dairy quality.</p>
            </motion.div>
            
            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">How it Works</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex gap-3">
                    <div className="mt-1"><Zap className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">Electrical impedance is continuously measured at 1kHz.</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-1"><Microscope className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">Changes in ionic concentration due to bacterial growth are tracked.</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-1"><BrainCircuit className="w-4 h-4 text-blue-500"/></div>
                    <p className="text-sm">Our ML model analyzes data streams instantly to flag spoilage.</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-indigo-100 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Core Features</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center gap-3"><Activity className="w-4 h-4 text-primary" /> <span className="text-sm">Real-time impedance detection</span></li>
                  <li className="flex items-center gap-3"><BrainCircuit className="w-4 h-4 text-primary" /> <span className="text-sm">ML-driven status prediction</span></li>
                  <li className="flex items-center gap-3"><Radio className="w-4 h-4 text-primary" /> <span className="text-sm">IoT-based sensor array</span></li>
                  <li className="flex items-center gap-3"><Monitor className="w-4 h-4 text-primary" /> <span className="text-sm">Live telemetry dashboard</span></li>
                </ul>
              </motion.div>
              
              <motion.div variants={fadeUpVariant} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">Key Benefits</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">Reduce dairy waste by up to 30% through early detection.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">Receive instant alerts before spoilage reaches critical levels.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> <span className="text-sm">Guarantee safe consumption for end consumers.</span></li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 bg-indigo-50/50">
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
              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-600">
                  <Factory className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Dairy Production Units</h3>
                <p className="text-sm text-muted-foreground">Monitor large batches securely before distribution to catch systematic issues early.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-6 text-primary">
                  <ShoppingCart className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Retail & Distribution</h3>
                <p className="text-sm text-muted-foreground">Verify freshness at the point of sale and during transit to ensure quality delivery.</p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center mb-6 text-purple-600">
                  <FlaskConical className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">Research Laboratories</h3>
                <p className="text-sm text-muted-foreground">Analyze milk degradation patterns and validate new preservation techniques.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Tech Specs */}
        <section className="py-24 bg-white">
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
                { label: "Response Time", value: "< 1 second" },
                { label: "Parameters", value: "Impedance, pH, Temperature, Microbial" },
                { label: "ML Model", value: "Random Forest Classifier" },
                { label: "Accuracy", value: "99.2%" },
                { label: "Interface", value: "REST API + Live Dashboard" }
              ].map((spec, i) => (
                <motion.div key={i} variants={fadeUpVariant} className="flex flex-col p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{spec.label}</span>
                  <span className="text-foreground font-medium">{spec.value}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white py-24 px-6 text-center">
          <motion.div 
            className="max-w-3xl mx-auto space-y-8"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Ready to monitor your milk quality?</h2>
            <p className="text-xl text-primary-foreground/80 font-medium max-w-xl mx-auto">
              Join operators using Phantom to ensure dairy safety.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link href="/signup" className="inline-flex justify-center items-center bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Create Account
              </Link>
              <Link href="/login" className="inline-flex justify-center items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
                Learn More
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground py-12 px-6 border-t border-slate-800 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-black flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9" cy="4" r="2.2" fill="white"/>
                <path d="M5.5 14.5C5.5 11.5 6.5 9 9 9C11.5 9 12.5 11.5 12.5 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M6.5 14.5L5.5 20M11.5 14.5L12.5 20" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M12 11.5L15 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                <rect x="15" y="8" width="3.5" height="6" rx="1" fill="white"/>
                <rect x="15.8" y="5.5" width="1.9" height="2.5" rx="0.5" fill="white"/>
                <rect x="15.5" y="4.8" width="2.5" height="1" rx="0.3" fill="rgba(255,255,255,0.7)"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl">
              <span className="text-white">Phantom</span>
              <span className="text-purple-400">: The Milk Man</span>
            </span>
            <span className="text-sm">&copy; 2025. All rights reserved.</span>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/login" className="hover:text-white transition-colors">Login</Link>
            <Link href="/signup" className="hover:text-white transition-colors">Sign Up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
