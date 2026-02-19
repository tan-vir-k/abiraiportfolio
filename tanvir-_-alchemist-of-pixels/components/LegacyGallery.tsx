import React from 'react';
import { Project } from '../types';
import { Archive } from 'lucide-react';

interface Props {
  items: Project[];
}

export const LegacyGallery: React.FC<Props> = ({ items }) => {
  return (
    <section className="py-16 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
           <h3 className="text-xl md:text-2xl font-bold text-zinc-300 tracking-tight flex items-center gap-3">
              Legacy Media <span className="text-zinc-600">vs.</span> <span className="text-accent">AI Revolution</span>
           </h3>
           <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mt-2 md:mt-0">
             The Foundation (2020-2023)
           </p>
        </div>

        {/* Minimal Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 opacity-50 hover:opacity-100 transition-opacity duration-500">
          {items.slice(0, 6).map((item) => (
            <div 
              key={item.id} 
              className="group relative aspect-video bg-zinc-900 overflow-hidden cursor-pointer"
            >
              <img 
                src={item.thumbnailUrl} 
                alt={item.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
