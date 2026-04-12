import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Zap, 
  Shield, 
  Activity, 
  ChevronRight, 
  Layers, 
  Target, 
  Brain, 
  Globe, 
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  Code2,
  ShieldCheck,
  Network
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const GlobalBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base Space Image */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 3 }}
        className="absolute inset-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=2048" 
          alt="Deep Space" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-dark-bg/40" />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5 + 0.2
          }}
          animate={{ 
            y: [null, (Math.random() * -200 - 100) + "px"],
            x: [null, (Math.random() * 50 - 25) + "px"],
            opacity: [null, 0]
          }}
          transition={{ 
            duration: Math.random() * 15 + 10, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
        />
      ))}

      {/* Scanning Line */}
      <motion.div 
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent blur-[1px]"
      />

      {/* Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-blue/20 rounded-full blur-[180px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-neon-purple/20 rounded-full blur-[180px] animate-pulse delay-1000" />
      
      {/* Global Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_80%,transparent_100%)]" />
    </div>
  );
};

const Navbar = ({ onOpenLegal }: { onOpenLegal: (type: 'privacy' | 'terms' | 'contact') => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-dark-bg/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.3)]">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            AETHERION
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#about" className="hover:text-neon-blue transition-colors">About</a>
          <a href="#how-it-works" className="hover:text-neon-blue transition-colors">How it Works</a>
          <a href="#features" className="hover:text-neon-blue transition-colors">Features</a>
          <a href="#impact" className="hover:text-neon-blue transition-colors">Impact</a>
          <button 
            onClick={() => onOpenLegal('contact')}
            className="hover:text-neon-blue transition-colors"
          >
            Contact
          </button>
          <button className="px-5 py-2 bg-white text-black rounded-full font-bold hover:bg-neon-blue hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Launch App
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dark-bg border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#impact" onClick={() => setIsMobileMenuOpen(false)}>Impact</a>
            <button 
              onClick={() => {
                onOpenLegal('contact');
                setIsMobileMenuOpen(false);
              }}
              className="text-left"
            >
              Contact
            </button>
            <button className="w-full py-3 bg-neon-blue text-black rounded-lg font-bold">
              Launch App
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-neon-blue mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
            </span>
            v1.0 Quantum Intelligence OS is Live
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 leading-[1.1]">
            AETHERION
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-10 font-display font-light">
            The Operating System for <span className="text-white font-medium">Strategic Intelligence</span>. 
            Simulate multiple futures and deliver optimal decisions through an AI CEO interface.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-bold overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Platform <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </motion.div>

        {/* Floating UI Elements for visual interest */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="glass rounded-2xl p-4 md:p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <Activity className="w-8 h-8 text-neon-blue mb-3" />
                <h4 className="font-bold text-sm mb-1">Quantum Simulation</h4>
                <p className="text-[10px] text-white/40">10^12 scenarios per second</p>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <Brain className="w-8 h-8 text-neon-purple mb-3" />
                <h4 className="font-bold text-sm mb-1">Multi-Agent Intel</h4>
                <p className="text-[10px] text-white/40">Autonomous strategic layers</p>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <Target className="w-8 h-8 text-green-400 mb-3" />
                <h4 className="font-bold text-sm mb-1">Predictive Analysis</h4>
                <p className="text-[10px] text-white/40">High-fidelity future mapping</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const VisualFlow = () => {
  const steps = [
    { icon: Globe, label: "User" },
    { icon: Brain, label: "AI CEO" },
    { icon: Layers, label: "Hidden Intelligence" },
    { icon: Activity, label: "Simulations" },
    { icon: Target, label: "Decision" },
    { icon: Zap, label: "Execution" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-bold mb-6">What is Aetherion?</h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Aetherion isn't just an AI; it's a strategic engine. It bridges the gap between raw data and decisive action by simulating thousands of potential futures simultaneously, allowing leaders to see the consequences of their choices before they make them.
          </p>
        </div>

        <div className="relative flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-4 md:gap-8">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-neon-blue shadow-[0_0_20px_rgba(0,242,255,0.1)] border-neon-blue/20">
                  <step.icon className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/50">{step.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <ChevronRight className="w-6 h-6 text-white/20 hidden md:block" />
              )}
            </div>
          ))}
          
          {/* Connecting line for desktop */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10 hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

const ThreatTicker = () => {
  const [text, setText] = useState("GLOBAL THREAT LEVEL: MONITORING");
  
  useEffect(() => {
    const interval = setInterval(() => {
      setText(prev => prev === "GLOBAL THREAT LEVEL: MONITORING" ? "PQC ENCRYPTION: ACTIVE" : "GLOBAL THREAT LEVEL: MONITORING");
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 glass border-neon-blue/30 rounded-full text-[10px] font-mono tracking-widest text-neon-blue animate-pulse">
      <div className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_10px_rgba(0,242,255,1)]" />
      {text}
    </div>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      title: "Input Decision",
      desc: "User inputs a complex strategic decision or problem into the interface.",
      icon: Globe
    },
    {
      title: "AI CEO Analysis",
      desc: "The AI CEO interface analyzes the problem using multi-modal intelligence.",
      icon: Brain
    },
    {
      title: "Hidden Simulation",
      desc: "Hidden multi-agent systems simulate thousands of potential strategies.",
      icon: Layers
    },
    {
      title: "Future Evaluation",
      desc: "Multiple future scenarios are evaluated for risk, ROI, and probability.",
      icon: BarChart3
    },
    {
      title: "Optimal Selection",
      desc: "The single most effective decision path is selected based on simulations.",
      icon: Target
    },
    {
      title: "Execution Plan",
      desc: "A detailed, actionable execution plan is generated for immediate implementation.",
      icon: Zap
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <h2 className="text-4xl font-bold">How it Works</h2>
          <ThreatTicker />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-neon-blue/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center text-neon-blue mb-6 group-hover:scale-110 transition-transform">
                <step.icon className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono text-white/40 mb-2">STEP 0{idx + 1}</div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const [showAll, setShowAll] = useState(false);
  
  const allFeatures = [
    {
      title: "Multi-Reality Simulation",
      desc: "Explore multiple parallel futures to understand long-term consequences.",
      icon: Activity,
      color: "text-neon-blue"
    },
    {
      title: "AI CEO Interface",
      desc: "A single, intelligent interaction point that simplifies complex data.",
      icon: Brain,
      color: "text-neon-purple"
    },
    {
      title: "Digital Twin",
      desc: "Real-time simulation of your entire organization or ecosystem.",
      icon: Globe,
      color: "text-blue-400"
    },
    {
      title: "Execution Intelligence",
      desc: "Actionable plans that bridge the gap between strategy and results.",
      icon: Zap,
      color: "text-yellow-400"
    },
    {
      title: "Risk Intelligence",
      desc: "Advanced detection of hidden uncertainties and black swan events.",
      icon: Shield,
      color: "text-red-400"
    },
    {
      title: "Quantum Engine",
      desc: "Inspired by quantum computing to solve non-linear strategic problems.",
      icon: Cpu,
      color: "text-green-400"
    },
    {
      title: "Deep Intelligence",
      desc: "Neural networks that identify patterns invisible to traditional analytics.",
      icon: Layers,
      color: "text-indigo-400"
    },
    {
      title: "Strategic Foresight",
      desc: "Anticipate market shifts before they happen with predictive modeling.",
      icon: Target,
      color: "text-orange-400"
    },
    {
      title: "Autonomous Execution",
      desc: "Self-correcting execution paths that adapt to real-time feedback.",
      icon: Zap,
      color: "text-cyan-400"
    }
  ];

  const displayedFeatures = showAll ? allFeatures : allFeatures.slice(0, 6);

  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Features</h2>
            <p className="text-white/60">Built for the next generation of strategic leadership.</p>
          </div>
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-neon-blue font-bold flex items-center gap-2 hover:gap-4 transition-all group"
          >
            {showAll ? "Show less" : "View all capabilities"} 
            <ArrowRight className={cn("w-4 h-4 transition-transform", showAll && "rotate-90")} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedFeatures.map((f, i) => (
              <motion.div 
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="p-1 rounded-3xl bg-gradient-to-br from-white/10 to-transparent hover:from-white/20 transition-all"
              >
                <div className="bg-dark-bg rounded-[calc(1.5rem-1px)] p-8 h-full">
                  <f.icon className={cn("w-10 h-10 mb-6", f.color)} />
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const PrototypePreview = () => {
  return (
    <section className="py-24 bg-white/[0.02] overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Prototype Preview</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="glass p-6 rounded-2xl border-l-4 border-l-neon-blue">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="text-neon-blue w-6 h-6" />
                <h4 className="font-bold">CEO Interaction Panel</h4>
              </div>
              <p className="text-sm text-white/60">
                Natural language interface for complex strategic inquiries. "Aetherion, simulate a 20% market contraction in Q3."
              </p>
            </div>
            
            <div className="glass p-6 rounded-2xl border-l-4 border-l-neon-purple">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="text-neon-purple w-6 h-6" />
                <h4 className="font-bold">Scenario Cards</h4>
              </div>
              <p className="text-sm text-white/60">
                Real-time metrics for Risk, ROI, and Probability across multiple simulated timelines.
              </p>
            </div>
            
            <div className="glass p-6 rounded-2xl border-l-4 border-l-green-400">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="text-green-400 w-6 h-6" />
                <h4 className="font-bold">Decision Dashboard</h4>
              </div>
              <p className="text-sm text-white/60">
                Visualizing the optimal path with clear execution steps and expected outcomes.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-neon-blue to-neon-purple opacity-20 blur-3xl" />
            <div className="relative glass rounded-3xl p-6 border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-neon-blue/20 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-neon-blue" />
                  </div>
                  <span className="font-mono text-xs">SIMULATION_ACTIVE</span>
                </div>
                <div className="text-xs text-white/40 font-mono">ID: AE-992-X</div>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Probability of Success</span>
                    <span className="text-neon-blue">99.5%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "99.5%" }}
                      className="h-full bg-neon-blue" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Risk Exposure</span>
                    <span className="text-red-400">0.5%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "0.5%" }}
                      className="h-full bg-red-400" 
                    />
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-white/40 uppercase mb-1">Projected ROI</div>
                    <div className="text-xl font-bold">+312%</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-white/40 uppercase mb-1">Time to Value</div>
                    <div className="text-xl font-bold">4.2mo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const UniqueValue = () => {
  const highlights = [
    { title: "CEO-Only Interface", desc: "Simplifies extreme complexity into intuitive interactions." },
    { title: "Multi-Agent Intel", desc: "Hidden intelligence layers working in perfect orchestration." },
    { title: "Quantum Engine", desc: "Solving non-linear problems that traditional AI cannot touch." },
    { title: "Explainable AI", desc: "Every decision comes with a clear, logical reasoning path." }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Why Aetherion is Unique</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <div key={i} className="p-8 rounded-2xl glass border-white/5 hover:bg-white/10 transition-all">
              <h3 className="text-lg font-bold mb-2 text-neon-blue">{h.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Impact = () => {
  const benefits = [
    { label: "Faster Decisions", value: "10x", icon: Zap },
    { label: "Reduced Risk", value: "95%", icon: Shield },
    { label: "Better Clarity", value: "100%", icon: Activity },
    { label: "Improved Outcomes", value: "96%", icon: TrendingUp }
  ];

  return (
    <section id="impact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-neon-blue/20 transition-colors">
                <b.icon className="w-8 h-8 text-white/40 group-hover:text-neon-blue transition-colors" />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2 tracking-tighter">{b.value}</div>
              <div className="text-sm text-white/40 uppercase tracking-widest">{b.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-3xl mx-auto glass p-12 md:p-20 rounded-[3rem] border-white/10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Redefine how decisions are made</h2>
          <p className="text-white/60 mb-10 text-lg">
            Join the elite organizations using Aetherion to navigate the complexities of the modern world.
          </p>
          <button className="px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-neon-blue hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            Explore Aetherion
          </button>
        </div>
      </div>
    </section>
  );
};

const TechReadiness = () => {
  const tech = [
    { name: "Post-Quantum Cryptography", icon: ShieldCheck },
    { name: "Multi-Agent Orchestration", icon: Network }
  ];

  return (
    <section className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-8">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/20">Technical Readiness Stack</span>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 hover:opacity-100 transition-opacity duration-700">
            {tech.map((t, i) => (
              <div key={i} className="flex items-center gap-3 group cursor-default">
                <t.icon className="w-5 h-5 text-white group-hover:text-neon-blue transition-colors" />
                <span className="text-sm font-bold tracking-tighter group-hover:text-white transition-colors">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onOpenLegal }: { onOpenLegal: (type: 'privacy' | 'terms' | 'contact') => void }) => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Cpu className="text-neon-blue w-5 h-5" />
          <span className="font-display font-bold tracking-tighter">AETHERION</span>
        </div>
        <div className="text-white/40 text-sm">
          Built by <span className="text-white font-medium">Team Aetherion</span>
        </div>
        <div className="flex items-center gap-6 text-white/40 text-sm">
          <button onClick={() => onOpenLegal('privacy')} className="hover:text-white transition-colors">Privacy</button>
          <button onClick={() => onOpenLegal('terms')} className="hover:text-white transition-colors">Terms</button>
          <button 
            onClick={() => onOpenLegal('contact')} 
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 transition-all font-medium"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
};

const LegalModal = ({ type, isOpen, onClose }: { type: 'privacy' | 'terms' | 'contact' | null, isOpen: boolean, onClose: () => void }) => {
  if (!type) return null;

  const content = {
    privacy: {
      title: "Privacy Policy",
      body: `
        Aetherion is committed to protecting your strategic data. 
        Our platform operates on a zero-knowledge architecture, meaning your simulations and decision paths are encrypted and inaccessible to anyone but your authorized users.
        
        1. Data Collection: We only collect essential metadata required for system performance.
        2. Data Usage: Your data is used exclusively to train your private instance of the Aetherion OS.
        3. Security: We employ quantum-resistant encryption for all data at rest and in transit.
      `
    },
    terms: {
      title: "Terms of Service",
      body: `
        By using Aetherion, you agree to the following terms:
        
        1. Usage: Aetherion is a strategic intelligence tool. Decisions made based on its simulations are the sole responsibility of the user.
        2. Intellectual Property: All simulations and unique decision paths generated remain the property of the user organization.
        3. Limitations: Aetherion provides probabilistic outcomes, not absolute certainties.
      `
    },
    contact: {
      title: "Contact Us",
      body: `
        Have questions about Aetherion? Our strategic intelligence team is here to help.
        
        Email: contact@aetherion.ai
        Location: India
        
        For enterprise inquiries, please include your organization name and the scale of strategic complexity you wish to solve.
      `
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative glass max-w-2xl w-full p-8 md:p-12 rounded-[2rem] border-white/10"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-3xl font-bold mb-6 text-neon-blue">{content[type].title}</h2>
            <div className="text-white/60 space-y-4 leading-relaxed whitespace-pre-line">
              {content[type].body}
            </div>
            <button 
              onClick={onClose}
              className="mt-10 w-full py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  const handleOpenLegal = (type: 'privacy' | 'terms' | 'contact') => {
    setLegalType(type);
  };

  return (
    <div className="min-h-screen selection:bg-neon-blue/30 selection:text-white">
      <GlobalBackground />
      <Navbar onOpenLegal={handleOpenLegal} />
      <main className="relative z-10">
        <Hero />
        <VisualFlow />
        <HowItWorks />
        <Features />
        <PrototypePreview />
        <UniqueValue />
        <Impact />
        <CTA />
        <TechReadiness />
      </main>
      <Footer onOpenLegal={handleOpenLegal} />
      <LegalModal 
        type={legalType} 
        isOpen={!!legalType} 
        onClose={() => setLegalType(null)} 
      />
    </div>
  );
}
