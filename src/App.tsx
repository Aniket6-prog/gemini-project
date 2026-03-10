"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Sun, Moon, ArrowRight, Code2, Sparkles, Layout } from "lucide-react";

// --- Magnetic Button Component ---
const MagneticButton = ({ children, className, onClick }: any) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");
  
  // Parallax Setup
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // Note: For Lenis Smooth Scrolling, wrap your layout.tsx in a <ReactLenis root> provider.

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? "dark bg-[#050505] text-[#FAFAFA]" : "bg-[#FAFAFA] text-[#050505]"}`}>
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-4 md:gap-8 px-4 py-3 rounded-full border border-black/10 dark:border-white/10 bg-white/30 dark:bg-black/30 backdrop-blur-xl w-[90%] max-w-5xl">
        <div className="font-bold tracking-tighter text-lg pr-4 border-r border-black/10 dark:border-white/10">
          True Hives
        </div>
        <ul className="hidden md:flex gap-8 text-sm font-medium opacity-60 dark:opacity-70">
          <li className="hover:opacity-100 transition-opacity cursor-pointer">Work</li>
          <li className="hover:opacity-100 transition-opacity cursor-pointer">Services</li>
          <li className="hover:opacity-100 transition-opacity cursor-pointer">Pricing</li>
          <li className="hover:opacity-100 transition-opacity cursor-pointer">FAQ</li>
        </ul>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <MagneticButton className="bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 rounded-full text-sm font-bold shadow-lg">
            Book a Call
          </MagneticButton>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.9]">
            Design. <br /> Dev. <span className="opacity-40">Intelligence.</span>
          </h1>
          <p className="mt-8 text-lg md:text-2xl opacity-60 max-w-[600px] mx-auto font-medium">
            We build digital ecosystems for the future. 
            Blending high-end UI with intelligent automation.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton className="bg-black text-white dark:bg-white dark:text-black px-8 py-4 rounded-full text-base font-bold flex items-center gap-2">
              Start Project <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton className="px-8 py-4 rounded-full text-base font-bold border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 backdrop-blur-md transition">
              View Showreel
            </MagneticButton>
          </div>
        </motion.div>

        {/* 3D Orb Placeholder */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-gray-500/20 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"
        />
      </section>

      {/* --- BENTO GRID (SERVICES) --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12">Core Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: UI/UX */}
          <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-2 relative h-[400px] rounded-[2rem] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-10 overflow-hidden group">
            <Layout className="mb-6 opacity-50" size={32} />
            <h3 className="text-3xl font-bold tracking-tight">UI/UX Design</h3>
            <p className="opacity-60 mt-2 max-w-sm">Crafting minimal, high-converting interfaces that feel like second nature.</p>
            {/* Mock Interface Snippet */}
            <div className="absolute -right-10 -bottom-20 w-[80%] h-[300px] bg-white dark:bg-[#0A0A0A] rounded-t-2xl border border-black/10 dark:border-white/10 shadow-2xl p-6 transform group-hover:-translate-y-4 transition-transform duration-500">
              <div className="h-4 w-1/3 bg-black/10 dark:bg-white/10 rounded mb-4" />
              <div className="h-32 w-full bg-black/5 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5" />
            </div>
          </motion.div>

          {/* Card 2: AI Automation */}
          <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-1 relative h-[400px] rounded-[2rem] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-10 flex flex-col items-center text-center group">
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="mt-8 mb-6 p-4 rounded-full bg-black/10 dark:bg-white/10">
              <Sparkles size={48} className="opacity-80" />
            </motion.div>
            <h3 className="text-3xl font-bold tracking-tight">AI Automation</h3>
            <p className="opacity-60 mt-2">Intelligent workflows to scale your operations effortlessly.</p>
          </motion.div>

          {/* Card 3: Development */}
          <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-3 relative h-[300px] rounded-[2rem] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-10 overflow-hidden flex items-center justify-between group">
            <div className="max-w-md z-10">
              <Code2 className="mb-6 opacity-50" size={32} />
              <h3 className="text-3xl font-bold tracking-tight">Full-Stack Development</h3>
              <p className="opacity-60 mt-2">React, Next.js, and scalable cloud architectures built for speed.</p>
            </div>
            {/* Code Snippet Visual */}
            <div className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-[#0D0D0D] border border-white/10 rounded-xl p-6 font-mono text-xs text-white/70 shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
              <span className="text-pink-500">export default</span> <span className="text-blue-400">function</span> TrueHives() {'{\n'}
              <br/>&nbsp;&nbsp;<span className="text-pink-500">return</span> (<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-green-400">Future</span> config={'{{'} scale: <span className="text-orange-400">"infinite"</span> {'}}'} /&gt;<br/>
              &nbsp;&nbsp;);<br/>
              {'}'}
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SELECTED WORK (MARQUEE & PARALLAX) --- */}
      <section className="py-20 overflow-hidden">
        {/* Marquee */}
        <div className="flex w-[200vw] overflow-hidden opacity-40 grayscale pointer-events-none mb-32">
          <motion.div 
            animate={{ x: [0, -1000] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex gap-20 items-center whitespace-nowrap px-10 text-4xl font-bold tracking-widest uppercase"
          >
            <span>Stripe</span><span>Apple</span><span>Linear</span><span>Vercel</span><span>Framer</span>
            <span>Stripe</span><span>Apple</span><span>Linear</span><span>Vercel</span><span>Framer</span>
          </motion.div>
        </div>

        {/* Parallax Image */}
        <div className="relative h-[60vh] w-[90%] max-w-7xl mx-auto rounded-[2rem] overflow-hidden border border-black/10 dark:border-white/10">
          <motion.div style={{ y }} className="absolute inset-0 bg-black/10 dark:bg-white/10 -z-10" />
          <div className="absolute inset-0 flex items-center justify-center">
             <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mix-blend-difference text-white">Selected Case Studies</h3>
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold tracking-tighter mb-6">Simple, scalable pricing.</h2>
        
        {/* Toggle */}
        <div className="flex items-center justify-center mb-16">
          <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/10 dark:border-white/10">
            <button onClick={() => setBilling("monthly")} className={`px-6 py-2 rounded-full text-sm font-semibold transition ${billing === "monthly" ? "bg-white dark:bg-[#111] shadow-sm" : "opacity-60"}`}>Monthly</button>
            <button onClick={() => setBilling("quarterly")} className={`px-6 py-2 rounded-full text-sm font-semibold transition ${billing === "quarterly" ? "bg-white dark:bg-[#111] shadow-sm" : "opacity-60"}`}>Quarterly</button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-8 rounded-[2rem] border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
            <h4 className="text-xl font-bold mb-2">Standard</h4>
            <div className="text-4xl font-bold tracking-tighter mb-6">${billing === "monthly" ? "2,995" : "2,495"}<span className="text-sm opacity-50 font-normal">/mo</span></div>
            <ul className="space-y-4 text-sm opacity-70 mb-8 font-medium">
              <li>• One request at a time</li>
              <li>• 48-hour delivery</li>
              <li>• Basic UI/UX Design</li>
            </ul>
            <button className="w-full py-3 rounded-full border border-black/20 dark:border-white/20 font-bold hover:bg-black/5 dark:hover:bg-white/5 transition">Get Started</button>
          </div>

          {/* PRO TIER - Apple Intelligence Glow */}
          <div className="relative p-[1px] rounded-[2rem] bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent">
            <div className="h-full p-8 rounded-[2rem] bg-[#FAFAFA] dark:bg-[#050505]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-black text-white dark:bg-white dark:text-black text-xs font-bold rounded-full">Most Popular</div>
              <h4 className="text-xl font-bold mb-2">Pro</h4>
              <div className="text-4xl font-bold tracking-tighter mb-6">${billing === "monthly" ? "4,995" : "3,995"}<span className="text-sm opacity-50 font-normal">/mo</span></div>
              <ul className="space-y-4 text-sm opacity-70 mb-8 font-medium">
                <li>• Two requests at a time</li>
                <li>• 24-hour delivery</li>
                <li>• Advanced AI Automation</li>
                <li>• Priority Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold shadow-lg">Get Started</button>
            </div>
          </div>

          <div className="p-8 rounded-[2rem] border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
            <h4 className="text-xl font-bold mb-2">Enterprise</h4>
            <div className="text-4xl font-bold tracking-tighter mb-6">Custom</div>
            <ul className="space-y-4 text-sm opacity-70 mb-8 font-medium">
              <li>• Unlimited concurrent requests</li>
              <li>• Dedicated Slack channel</li>
              <li>• Full ecosystem architecture</li>
            </ul>
            <button className="w-full py-3 rounded-full border border-black/20 dark:border-white/20 font-bold hover:bg-black/5 dark:hover:bg-white/5 transition">Contact Us</button>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="pt-32 pb-10 px-6 border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[15vw] leading-none font-bold tracking-tighter text-center mb-20 opacity-90">
            Let's Build.
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-black/10 dark:border-white/10 pt-10 text-sm font-medium">
            <div>
              <div className="font-bold mb-4 opacity-50">Studio</div>
              <ul className="space-y-3 opacity-80">
                <li className="hover:opacity-100 cursor-pointer">Work</li>
                <li className="hover:opacity-100 cursor-pointer">About</li>
                <li className="hover:opacity-100 cursor-pointer">Careers</li>
              </ul>
            </div>
            <div>
              <div className="font-bold mb-4 opacity-50">Socials</div>
              <ul className="space-y-3 opacity-80">
                <li className="hover:opacity-100 cursor-pointer">Twitter / X</li>
                <li className="hover:opacity-100 cursor-pointer">LinkedIn</li>
                <li className="hover:opacity-100 cursor-pointer">Dribbble</li>
              </ul>
            </div>
            <div className="col-span-2 md:text-right">
              <div className="font-bold mb-4 opacity-50">Contact</div>
              <p className="opacity-80 text-lg">hello@truehives.com</p>
            </div>
          </div>
          
          <div className="mt-20 text-center text-xs opacity-40">
            © {new Date().getFullYear()} True Hives Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
