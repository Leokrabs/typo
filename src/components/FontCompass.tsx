import type { FontPair } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface FontCompassProps {
  pairs: FontPair[];
  selectedPair: FontPair;
  onSelectPair: (pair: FontPair) => void;
}

export default function FontCompass({ pairs, selectedPair, onSelectPair }: FontCompassProps) {
  return (
    <div className="bg-white/60 backdrop-blur-md border border-black/5 p-6 rounded-3xl flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Font Compass</h3>
        <span className="text-xs uppercase tracking-widest opacity-50">Explore Space</span>
      </div>

      <div className="relative w-full aspect-square bg-[#f0eee9] rounded-2xl border border-black/5 overflow-hidden">
        {/* Axes */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-black/10" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-black/10" />
        
        {/* Labels */}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-widest opacity-40">Expressive</span>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-widest opacity-40">Neutral</span>
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-medium uppercase tracking-widest opacity-40 -rotate-90 origin-center">Classic</span>
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-medium uppercase tracking-widest opacity-40 rotate-90 origin-center">Modern</span>

        {/* Data Points */}
        {pairs.map((pair) => {
          // Map -1 to 1 to 10% to 90%
          const left = `${((pair.compass.classicModern + 1) / 2) * 80 + 10}%`;
          const top = `${((-pair.compass.neutralExpressive + 1) / 2) * 80 + 10}%`;
          
          const isSelected = selectedPair.id === pair.id;

          return (
            <motion.button
              key={pair.id}
              onClick={() => onSelectPair(pair)}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all group",
                isSelected ? "bg-black scale-125 z-10" : "bg-black/40 hover:bg-black/70 hover:scale-110"
              )}
              style={{ left, top }}
              layoutId={`compass-dot-${pair.id}`}
            >
              {/* Tooltip */}
              <div className={cn(
                "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-[10px] whitespace-nowrap rounded pointer-events-none transition-opacity",
                isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}>
                {pair.name}
              </div>
              {isSelected && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-black animate-ping opacity-20 pointer-events-none" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
