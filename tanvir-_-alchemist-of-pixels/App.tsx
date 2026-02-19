import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { VerticalGallery } from './components/VerticalGallery';
import { AIChat } from './components/AIChat';
import { PORTFOLIO_ITEMS } from './constants';
import { Mail } from 'lucide-react'; // Removed Instagram

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Filter only vertical items for the main feed
  const verticalItems = PORTFOLIO_ITEMS.filter(item => item.isVertical);

  return (
    <div className="bg-black min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#38bdf8] selection:text-black">
      {/* Fixed Hero Section */}
      <div className="fixed inset-0 z-0">
        <Hero />
      </div>

      {/* Scrollable Content Overlay */}
      <div className="relative z-10 mt-[100vh] bg-black border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,1)]">
        <VerticalGallery items={verticalItems} />
        
        {/* Footer */}
        <footer className="py-24 flex flex-col items-center justify-center text-center border-t border-zinc-900 bg-black">
           <h2 className="text-2xl md:text-4xl font-bold tracking-widest uppercase mb-8">
             The Future is Here. <br/>
             <span className="text-[#38bdf8]">Let’s Work.</span>
           </h2>
           
           {/* Upgraded Contact Button */}
           <div className="flex justify-center">
             <a 
               href="mailto:freelancerabirhassan@gmail.com" 
               className="flex items-center gap-3 text-zinc-300 hover:text-[#38bdf8] transition-colors group p-4 border border-zinc-800 hover:border-[#38bdf8] rounded-full shadow-[0_0_15px_rgba(0,0,0,0)] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] bg-zinc-900/50"
             >
               <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
               <span className="font-mono text-sm md:text-base tracking-wider">freelancerabirhassan@gmail.com</span>
             </a>
           </div>
           
           <p className="mt-16 text-zinc-800 text-[10px] font-mono tracking-widest uppercase">
             © {new Date().getFullYear()} Tanvir Alchemist
           </p>
        </footer>
      </div>

      <AIChat />
    </div>
  );
};

export default App;