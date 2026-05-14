import { useState, useMemo } from 'react';
import { fontPairs, useCases, tasteModes, type FontPair } from './data/mockData';
import Generator from './components/Generator';
import FontResults from './components/FontResults';
import LivePreview from './components/LivePreview';
import FontCompass from './components/FontCompass';
import WhyItWorks from './components/WhyItWorks';
import CssExport from './components/CssExport';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const tasteModeCoordinates: Record<string, { cm: number, ne: number }> = {
    'Swiss Clean': { cm: 0.8, ne: 0.3 },
    'Portfolio Flex': { cm: 0.9, ne: 0.9 },
    'Editorial': { cm: -0.6, ne: 0.6 },
    'Soft Startup': { cm: 0.7, ne: -0.2 },
    'Luxury Minimal': { cm: -0.9, ne: 0.2 },
    'Brutalist': { cm: 0.5, ne: 0.8 },
    'Tech Product': { cm: 0.2, ne: -0.7 },
  };

  const [selectedPair, setSelectedPair] = useState<FontPair>(fontPairs[0]);
  const [projectDescription, setProjectDescription] = useState('');
  const [selectedUseCase, setSelectedUseCase] = useState(useCases[0]);
  const [selectedTasteMode, setSelectedTasteMode] = useState(tasteModes[0]);
  
  const [filters, setFilters] = useState({
    classicModern: tasteModeCoordinates[tasteModes[0]].cm,
    neutralExpressive: tasteModeCoordinates[tasteModes[0]].ne,
    safeExperimental: 0,
    cyrillicOnly: false,
    freeOnly: true,
  });

  const handleTasteModeSelect = (mode: string) => {
    setSelectedTasteMode(mode);
    const coords = tasteModeCoordinates[mode];
    if (coords) {
      setFilters(prev => ({
        ...prev,
        classicModern: coords.cm,
        neutralExpressive: coords.ne
      }));
    }
  };

  const [isGenerating, setIsGenerating] = useState(false);

  // Sorting logic based on taste controls and input text
  const sortedPairs = useMemo(() => {
    // Generate a seed from text and use case to add "AI generation" feel
    let hash = 0;
    const combinedInput = projectDescription.toLowerCase() + selectedUseCase;
    for (let i = 0; i < combinedInput.length; i++) {
      hash = ((hash << 5) - hash) + combinedInput.charCodeAt(i);
      hash |= 0;
    }
    const seed = Math.abs(hash) || 1;

    // We can also extract some meaning. If user types "luxury", push coordinates
    let targetCM = filters.classicModern;
    let targetNE = filters.neutralExpressive;

    const desc = projectDescription.toLowerCase();
    if (desc.includes('luxury') || desc.includes('elegant') || desc.includes('classic')) {
      targetCM -= 0.5;
      targetNE -= 0.2;
    }
    if (desc.includes('brutal') || desc.includes('bold') || desc.includes('loud')) {
      targetCM += 0.3;
      targetNE += 0.5;
    }
    if (desc.includes('clean') || desc.includes('minimal') || desc.includes('startup')) {
      targetCM += 0.4;
      targetNE -= 0.4;
    }

    const filteredAndScored = [...fontPairs]
      .filter(pair => {
        if (filters.cyrillicOnly && !pair.cyrillicSupport) return false;
        if (filters.freeOnly && !pair.freeFont) return false;
        return true;
      })
      .map(pair => {
        // Calculate true distance from target coordinates
        const dist = Math.pow(pair.compass.classicModern - targetCM, 2) + 
                     Math.pow(pair.compass.neutralExpressive - targetNE, 2);
        
        // Add text-based noise so results shuffle a bit when text changes
        const noise = ((seed * pair.name.charCodeAt(0)) % 20) / 100;
        
        const finalDist = dist + noise;
        
        // Calculate dynamic match score (0 dist = 98 score, higher dist = lower score)
        const calculatedScore = Math.max(40, Math.min(99, 99 - (finalDist * 18) + ((seed % 5) - 2)));
        
        return {
          ...pair,
          matchScore: Math.round(calculatedScore),
          _sortScore: calculatedScore
        };
      })
      .sort((a, b) => b._sortScore - a._sortScore);

    // Return the top 7 so it feels like a specific curated selection but gives more options
    return filteredAndScored.slice(0, 7);
  }, [filters, projectDescription, selectedUseCase]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      if (sortedPairs.length > 0) {
        setSelectedPair(sortedPairs[0]);
      }
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  };

  return (
    <div className="min-h-screen relative w-full pt-12">
      {/* Main Layout */}
      <main className="max-w-[1600px] mx-auto px-4 md:px-8 pb-24 lg:flex lg:gap-12 relative z-10">
        
        {/* Left Column (Controls & Results) */}
        <div className="lg:w-[500px] xl:w-[600px] shrink-0 flex flex-col gap-12">
          
          <Generator 
            projectDescription={projectDescription}
            setProjectDescription={setProjectDescription}
            selectedUseCase={selectedUseCase}
            setSelectedUseCase={setSelectedUseCase}
            selectedTasteMode={selectedTasteMode}
            setSelectedTasteMode={handleTasteModeSelect}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          <FontCompass 
            pairs={sortedPairs}
            selectedPair={selectedPair}
            onSelectPair={setSelectedPair}
          />

          <div id="results-section">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
              Recommended for you
              <span className="text-xs bg-black/5 px-2 py-1 rounded-md text-black/60 font-mono">
                {sortedPairs.length} found
              </span>
            </h2>
            
            {sortedPairs.length > 0 ? (
              <FontResults 
                pairs={sortedPairs}
                selectedPair={selectedPair}
                onSelectPair={setSelectedPair}
              />
            ) : (
              <div className="p-12 border border-dashed border-black/10 rounded-3xl text-center text-black/50">
                No font pairs match your exact criteria. Try adjusting the toggles or sliders.
              </div>
            )}
          </div>

        </div>

        {/* Right Column (Sticky Preview) */}
        <div className="hidden lg:block lg:flex-1 relative">
          <div className="sticky top-8 flex flex-col gap-8 h-[calc(100vh-4rem)] overflow-y-auto hide-scrollbar pb-12">
            
            <LivePreview pair={selectedPair} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <WhyItWorks pair={selectedPair} />
              <CssExport pair={selectedPair} />
            </div>
            
          </div>
        </div>
      </main>

      {/* Mobile Sticky Preview Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-black/5 z-50 flex gap-4">
         <button 
           onClick={() => document.getElementById('mobile-preview')?.scrollIntoView({ behavior: 'smooth' })}
           className="flex-1 bg-black text-white py-3 rounded-xl font-medium"
         >
           View Preview
         </button>
      </div>

      {/* Mobile Preview Section */}
      <div id="mobile-preview" className="lg:hidden px-4 pb-24 relative z-10">
        <h2 className="text-2xl font-bold mb-6 pt-12">Live Preview</h2>
        <LivePreview pair={selectedPair} />
        <div className="flex flex-col gap-8 mt-8">
          <WhyItWorks pair={selectedPair} />
          <CssExport pair={selectedPair} />
        </div>
      </div>

    </div>
  );
}
