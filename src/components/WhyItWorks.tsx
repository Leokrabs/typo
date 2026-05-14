import type { FontPair } from '../data/mockData';
import { motion } from 'framer-motion';

export default function WhyItWorks({ pair }: { pair: FontPair }) {
  
  const MetricBar = ({ label, value }: { label: string, value: number }) => (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-xs font-medium uppercase tracking-widest opacity-60">
        <span>{label}</span>
        <span>{value}/100</span>
      </div>
      <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-black rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-white/60 backdrop-blur-md border border-black/5 p-6 md:p-8 rounded-3xl flex flex-col gap-8">
      <h3 className="font-semibold text-xl">Why it works</h3>
      
      <div className="flex flex-col gap-6">
        <MetricBar label="Contrast" value={pair.metrics.contrast} />
        <MetricBar label="Readability" value={pair.metrics.readability} />
        <MetricBar label="Personality" value={pair.metrics.personality} />
      </div>

      <div className="grid grid-cols-2 gap-6 pt-6 border-t border-black/5">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest opacity-50">Best for</span>
          <ul className="text-sm flex flex-col gap-1">
            {pair.bestUseCases.map((useCase, i) => (
              <li key={i} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-green-500" />
                {useCase}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest opacity-50">Avoid</span>
          <ul className="text-sm flex flex-col gap-1">
            {pair.whatToAvoid.map((avoid, i) => (
              <li key={i} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-red-500" />
                {avoid}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
