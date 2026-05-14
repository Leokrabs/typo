import type { FontPair } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

export default function LivePreview({ pair }: { pair: FontPair }) {
  const headingStyle = { fontFamily: pair.headingFont };
  const bodyStyle = { fontFamily: pair.bodyFont };

  return (
    <div className="bg-white rounded-[2rem] border border-black/5 overflow-hidden flex flex-col h-full min-h-[600px] relative">
      
      {/* Browser Chrome */}
      <div className="h-12 bg-black/5 border-b border-black/5 flex items-center px-4 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="mx-auto px-6 py-1 bg-white rounded-md text-[10px] font-medium opacity-50 font-mono">
          preview.pairtype.com
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={pair.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex-1 overflow-y-auto hide-scrollbar p-8 md:p-12 lg:p-16 flex flex-col gap-24"
        >
          {/* Section 1: Hero */}
          <div className="flex flex-col gap-6 max-w-2xl">
            <span className="text-sm font-semibold tracking-widest uppercase text-black/60" style={bodyStyle}>
              Introducing The New Standard
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight" style={headingStyle}>
              Design tools for the creative mind.
            </h1>
            <p className="text-lg md:text-xl opacity-70 leading-relaxed max-w-xl" style={bodyStyle}>
              Stop fighting with your tools. Experience a workflow designed specifically for product designers who care about typography, spacing, and rhythm.
            </p>
            <div className="flex gap-4 mt-4" style={bodyStyle}>
              <button className="px-8 py-4 bg-black text-white rounded-full font-medium transition-colors hover:bg-black/90">
                Start for free
              </button>
              <button className="px-8 py-4 bg-black/5 rounded-full font-medium hover:bg-black/10 transition-colors">
                Read the manifesto
              </button>
            </div>
          </div>

          {/* Section 2: Article / Editorial */}
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold mb-8" style={headingStyle}>
              The Importance of Rhythm
            </h2>
            <div className="flex flex-col gap-6 text-base md:text-lg opacity-80 leading-relaxed" style={bodyStyle}>
              <p>
                Good design is obvious. Great design is transparent. When typography is handled correctly, it becomes invisible to the reader, allowing the message to pass through without friction.
              </p>
              <p>
                Consider the relationship between headings and body text. It is not merely about contrast in size, but about the structural harmony between letterforms.
              </p>
            </div>
          </div>

          {/* Section 3: Product UI / Card */}
          <div className="max-w-md bg-[#f7f6f3] p-8 rounded-3xl border border-black/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-black/10" />
              <div>
                <h3 className="font-semibold text-lg" style={headingStyle}>Elara System</h3>
                <span className="text-sm opacity-60" style={bodyStyle}>Workspace Alpha</span>
              </div>
            </div>
            <p className="opacity-70 leading-relaxed mb-6" style={bodyStyle}>
              A comprehensive UI kit built on principles of architectural spacing and editorial typography.
            </p>
            
            {/* UI Elements */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center py-3 border-b border-black/5">
                <span className="font-medium" style={bodyStyle}>Storage used</span>
                <span className="opacity-60" style={bodyStyle}>45%</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-black/5">
                <span className="font-medium" style={bodyStyle}>Team members</span>
                <span className="opacity-60" style={bodyStyle}>12/20</span>
              </div>
              <input 
                type="text" 
                placeholder="Invite member..." 
                className="w-full mt-2 bg-white px-4 py-3 rounded-xl border border-black/10 focus:outline-none"
                style={bodyStyle}
              />
            </div>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
