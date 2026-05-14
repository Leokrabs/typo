import { useCases, tasteModes } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface GeneratorProps {
  projectDescription: string;
  setProjectDescription: (v: string) => void;
  selectedUseCase: string;
  setSelectedUseCase: (v: string) => void;
  selectedTasteMode: string;
  setSelectedTasteMode: (v: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export default function Generator({
  projectDescription,
  setProjectDescription,
  selectedUseCase,
  setSelectedUseCase,
  selectedTasteMode,
  setSelectedTasteMode,
  onGenerate,
  isGenerating
}: GeneratorProps) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4" style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic' }}>
          Describe your project.
        </h2>
        <textarea 
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="e.g., Product designer portfolio, minimal, premium, but not boring..."
          className="w-full h-32 p-4 bg-white/50 backdrop-blur-sm border border-black/10 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-black/20 transition-all resize-none placeholder:text-black/30"
        />
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium uppercase tracking-wider opacity-60">Use Case</label>
        <div className="flex flex-wrap gap-2">
          {useCases.map(uc => (
            <button
              key={uc}
              onClick={() => setSelectedUseCase(uc)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                selectedUseCase === uc 
                  ? "bg-black text-white border-black" 
                  : "bg-white/40 border-black/5 hover:border-black/20 text-black/70"
              )}
            >
              {uc}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium uppercase tracking-wider opacity-60">Taste Mode</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {tasteModes.map(tm => (
            <button
              key={tm}
              onClick={() => setSelectedTasteMode(tm)}
              className={cn(
                "px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 border text-left flex items-center justify-between",
                selectedTasteMode === tm 
                  ? "bg-white border-black/20" 
                  : "bg-white/40 border-black/5 hover:bg-white/60 text-black/70"
              )}
            >
              {tm}
              {selectedTasteMode === tm && (
                <motion.div layoutId="taste-indicator" className="w-2 h-2 rounded-full bg-black" />
              )}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full bg-black text-white py-4 rounded-2xl text-lg font-medium hover:bg-black/90 transition-colors active:scale-[0.98] mt-2 disabled:opacity-80 flex items-center justify-center gap-3"
      >
        {isGenerating ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing taste...
          </>
        ) : (
          "Generate pairs"
        )}
      </button>
    </div>
  );
}
