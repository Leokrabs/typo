import type { FontPair } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface FontResultsProps {
  pairs: FontPair[];
  selectedPair: FontPair;
  onSelectPair: (pair: FontPair) => void;
}

export default function FontResults({ pairs, selectedPair, onSelectPair }: FontResultsProps) {
  return (
    <div className="flex flex-col gap-6">
      {pairs.map((pair) => {
        const isSelected = selectedPair.id === pair.id;
        
        return (
          <motion.div
            key={pair.id}
            layoutId={`card-${pair.id}`}
            onClick={() => onSelectPair(pair)}
            className={cn(
              "p-6 md:p-8 rounded-[2rem] cursor-pointer transition-all duration-500 relative overflow-hidden group outline-none",
              isSelected 
                ? "bg-white ring-2 ring-black ring-inset scale-[1.02] z-10" 
                : "bg-white/40 border border-black/5 hover:bg-white/80 hover:-translate-y-1 hover:border-black/10 scale-100"
            )}
          >
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest opacity-40 mb-2">{pair.name}</div>
                <div className="flex flex-wrap gap-2">
                  {pair.moodTags.map(tag => (
                    <span key={tag} className={cn(
                      "text-[10px] font-medium px-2.5 py-1 rounded-md uppercase tracking-wider transition-colors",
                      isSelected ? "bg-black/5 text-black/80" : "bg-white/60 text-black/60 border border-black/5 group-hover:bg-white"
                    )}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {pair.cyrillicSupport && (
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md border border-blue-100 uppercase tracking-widest">CYR</span>
                )}
                <div className="flex flex-col items-end">
                  <span className="text-2xl md:text-3xl font-semibold leading-none text-black">{pair.matchScore}</span>
                  <span className="text-[10px] font-medium uppercase tracking-widest opacity-40 mt-1">Match</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-6 relative z-10">
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="text-xs font-medium uppercase tracking-widest opacity-30 w-16 shrink-0">Heading</span>
                <span className="text-3xl md:text-4xl whitespace-nowrap overflow-hidden text-ellipsis text-black" style={{ fontFamily: pair.headingFont }}>
                  {pair.headingFont}
                </span>
              </div>
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="text-xs font-medium uppercase tracking-widest opacity-30 w-16 shrink-0">Body</span>
                <span className="text-xl md:text-2xl whitespace-nowrap overflow-hidden text-ellipsis text-black/80" style={{ fontFamily: pair.bodyFont }}>
                  {pair.bodyFont}
                </span>
              </div>
            </div>

            <p className={cn(
              "text-sm leading-relaxed relative z-10 transition-opacity duration-300 pr-12",
              isSelected ? "opacity-80" : "opacity-50 line-clamp-2 group-hover:opacity-70"
            )}>
              {pair.explanation}
            </p>
            
            {/* Active Indicator Icon */}
            <AnimatePresence>
              {isSelected && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: 20 }}
                  className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        );
      })}
    </div>
  );
}
