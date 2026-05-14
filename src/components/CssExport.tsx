import { useState } from 'react';
import type { FontPair } from '../data/mockData';

export default function CssExport({ pair }: { pair: FontPair }) {
  const [copied, setCopied] = useState(false);

  const getCss = () => {
    return `:root {
  --font-heading: '${pair.headingFont}', sans-serif;
  --font-body: '${pair.bodyFont}', sans-serif;
}

body {
  font-family: var(--font-body);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
}`;
  };

  const getTailwind = () => {
    return `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        heading: ['${pair.headingFont}', 'sans-serif'],
        body: ['${pair.bodyFont}', 'sans-serif'],
      },
    },
  },
}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCss() + '\n\n' + getTailwind());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white/60 backdrop-blur-md border border-black/5 p-6 md:p-8 rounded-3xl flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-xl">Export</h3>
        <button 
          onClick={handleCopy}
          className="text-xs font-medium uppercase tracking-widest bg-black text-white px-4 py-2 rounded-full hover:bg-black/80 transition-colors"
        >
          {copied ? 'Copied!' : 'Copy All'}
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-4 overflow-y-auto min-h-[200px] hide-scrollbar">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest opacity-50">CSS Variables</span>
          <pre className="text-[10px] sm:text-xs font-mono bg-black/5 p-4 rounded-xl overflow-x-auto text-black/80">
            {getCss()}
          </pre>
        </div>

        <div className="flex flex-col gap-2 mt-2">
          <span className="text-xs font-medium uppercase tracking-widest opacity-50">Tailwind Config</span>
          <pre className="text-[10px] sm:text-xs font-mono bg-black/5 p-4 rounded-xl overflow-x-auto text-black/80">
            {getTailwind()}
          </pre>
        </div>
      </div>
    </div>
  );
}
