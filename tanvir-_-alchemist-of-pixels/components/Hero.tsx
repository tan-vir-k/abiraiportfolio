import React from 'react';
import { ArrowDown, Zap, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-black selection:bg-[#38bdf8] selection:text-black py-24 md:py-0">
      
      {/* Floating Brand Logo: Centered on mobile, Left on PC */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 md:top-10 md:left-10 md:translate-x-0 z-50 flex items-center cursor-default hover:scale-105 transition-transform duration-300">
          <div className="flex items-baseline gap-2">
              {/* Main Studio Name */}
              <span className="text-xl md:text-2xl font-black text-white tracking-[0.15em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  TANVIR
              </span>
              {/* Legal/Alias Badge */}
              <span className="text-[10px] md:text-xs font-mono text-[#38bdf8] tracking-widest uppercase bg-[#38bdf8]/10 px-2 py-0.5 rounded border border-[#38bdf8]/30 shadow-[0_0_10px_rgba(56,189,248,0.2)]">
                  (ABIR)
              </span>
          </div>
      </div>

      {/* Geometric Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08]" 
           style={{ 
             backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

      {/* Abstract Gradient Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-[#38bdf8]/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Content Container */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center justify-center w-full mt-8 md:mt-0">
        
        {/* Eyebrow */}
        <h3 className="text-[10px] sm:text-xs md:text-base font-bold tracking-[0.4em] md:tracking-[0.6em] text-[#38bdf8] mb-4 md:mb-6 uppercase">
          BEYOND TRADITIONAL PRODUCTION
        </h3>

        {/* Main Headline Group */}
        <div className="relative flex flex-col items-center mb-6 md:mb-10 w-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-[#38bdf8]/15 blur-[60px] rounded-full pointer-events-none"></div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.1] relative z-10 w-full uppercase">
                <span className="block">IF YOU CAN IMAGINE IT,</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#38bdf8] animate-pulse-slow mt-1 md:mt-2">
                    WE CAN GENERATE IT.
                </span>
            </h1>
        </div>

        {/* Sub-text */}
        <p className="max-w-3xl mx-auto text-xs sm:text-sm md:text-lg text-zinc-400 mb-8 md:mb-12 font-light leading-relaxed relative z-10 px-2">
          You're here because you see the potential of AI video. Bringing a brand's vision to life has never been this fast or this fascinating. With a 5-year foundation in visual media, I engineer high-end commercials and natural UGC that capture attention, helping forward-thinking brands dominate their market through powerful campaigns.
        </p>

        {/* System Note */}
        <div className="relative group animate-float cursor-default z-20 w-full max-w-4xl px-2 sm:px-0">
            <div className="absolute -inset-[1px] bg-[#38bdf8] rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 bg-black/90 backdrop-blur-2xl border border-[#38bdf8]/30 px-5 py-6 md:px-8 md:py-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                
                <div className="relative shrink-0 flex items-center justify-center md:self-center hidden md:flex">
                    <div className="w-3 h-3 bg-[#38bdf8] rounded-full absolute animate-ping opacity-75"></div>
                    <div className="w-3 h-3 bg-[#38bdf8] rounded-full relative shadow-[0_0_15px_#38bdf8]"></div>
                </div>
                
                <div className="hidden md:block w-px h-16 bg-white/10 shrink-0"></div>
                
                <div className="text-left w-full">
                    <p className="text-[10px] md:text-xs font-bold text-[#38bdf8] tracking-[0.2em] mb-2 uppercase flex items-center justify-start gap-2">
                        <Zap className="w-3 h-3" /> THE UPGRADE CURVE
                    </p>
                    <p className="text-xs sm:text-sm md:text-[15px] text-zinc-200 leading-relaxed font-mono">
                        The AI landscape shifts overnight. The examples below prove my eye for direction and storytelling. But with the latest AI generation capabilities, your next project will be <span className="text-[#38bdf8] font-bold">lightyears ahead</span> of what you see here.
                    </p>
                </div>
            </div>
        </div>

        {/* The Hook Badge */}
        <div className="mt-8 md:mt-12 inline-flex items-center justify-center gap-2 md:gap-3 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md relative z-10 shadow-[0_0_20px_rgba(56,189,248,0.1)] w-fit mx-auto">
            <Play className="w-3 h-3 md:w-4 md:h-4 text-[#38bdf8] fill-[#38bdf8] shrink-0" />
            <span className="text-[11px] sm:text-xs md:text-base text-zinc-300">
                You won't believe it, but <strong className="text-white font-semibold tracking-wide">every video below is AI-generated.</strong>
            </span>
        </div>

      </div>
      
      {/* Scroll Indicator */}
       <div className="absolute bottom-4 md:bottom-8 animate-bounce text-zinc-600 hidden sm:block">
           <ArrowDown className="w-5 h-5 md:w-6 md:h-6" />
        </div>
    </section>
  );
};