interface TasteControlsProps {
  filters: {
    classicModern: number;
    neutralExpressive: number;
    safeExperimental: number;
    cyrillicOnly: boolean;
    freeOnly: boolean;
  };
  setFilters: (filters: any) => void;
}

export default function TasteControls({ filters, setFilters }: TasteControlsProps) {
  
  const updateFilter = (key: string, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const sliderThumbClasses = "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:rounded-full [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-black [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full";

  return (
    <div className="bg-white/60 backdrop-blur-md border border-black/5 p-6 rounded-3xl flex flex-col gap-8">
      <h3 className="font-semibold text-lg">Taste Controls</h3>
      
      <div className="flex flex-col gap-6">
        
        {/* Slider 1 */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium uppercase tracking-widest opacity-60">
            <span>Classic</span>
            <span>Modern</span>
          </div>
          <input 
            type="range" min="-1" max="1" step="0.1" 
            value={filters.classicModern}
            onChange={(e) => updateFilter('classicModern', parseFloat(e.target.value))}
            className={`w-full h-1 bg-black/10 rounded-full appearance-none outline-none cursor-pointer ${sliderThumbClasses}`}
          />
        </div>

        {/* Slider 2 */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium uppercase tracking-widest opacity-60">
            <span>Neutral</span>
            <span>Expressive</span>
          </div>
          <input 
            type="range" min="-1" max="1" step="0.1" 
            value={filters.neutralExpressive}
            onChange={(e) => updateFilter('neutralExpressive', parseFloat(e.target.value))}
            className={`w-full h-1 bg-black/10 rounded-full appearance-none outline-none cursor-pointer ${sliderThumbClasses}`}
          />
        </div>

        {/* Slider 3 */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium uppercase tracking-widest opacity-60">
            <span>Safe</span>
            <span>Experimental</span>
          </div>
          <input 
            type="range" min="-1" max="1" step="0.1" 
            value={filters.safeExperimental}
            onChange={(e) => updateFilter('safeExperimental', parseFloat(e.target.value))}
            className={`w-full h-1 bg-black/10 rounded-full appearance-none outline-none cursor-pointer ${sliderThumbClasses}`}
          />
        </div>

      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-black/5">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm font-medium group-hover:opacity-80 transition-opacity">Cyrillic support only</span>
          <div className={`w-11 h-6 rounded-full transition-colors relative ${filters.cyrillicOnly ? 'bg-black' : 'bg-black/10'}`}>
            <input 
              type="checkbox" className="hidden" 
              checked={filters.cyrillicOnly} 
              onChange={(e) => updateFilter('cyrillicOnly', e.target.checked)} 
            />
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${filters.cyrillicOnly ? 'left-6' : 'left-1'}`} />
          </div>
        </label>
        
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm font-medium group-hover:opacity-80 transition-opacity">Free fonts only</span>
          <div className={`w-11 h-6 rounded-full transition-colors relative ${filters.freeOnly ? 'bg-[#ff4500]' : 'bg-black/10'}`}>
            <input 
              type="checkbox" className="hidden" 
              checked={filters.freeOnly} 
              onChange={(e) => updateFilter('freeOnly', e.target.checked)} 
            />
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${filters.freeOnly ? 'left-6' : 'left-1'}`} />
          </div>
        </label>
      </div>

    </div>
  );
}
