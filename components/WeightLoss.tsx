import { ArrowUpRight, ArrowDown } from 'lucide-react';

export default function WeightLoss() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-20 bg-[#FFDAB9] rounded-[2.5rem] mx-4 md:mx-8 my-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Chart Graphic */}
        <div className="bg-white rounded-3xl p-8 shadow-sm relative">
          <div className="absolute top-8 right-8 flex gap-2">
            <div className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-1 rounded uppercase">30 LBS</div>
            <div className="bg-[#FFDAB9] text-orange-900 text-[10px] font-bold px-2 py-1 rounded uppercase">45 LBS</div>
          </div>
          
          <div className="h-64 mt-12 flex items-end gap-1 relative border-b border-l border-zinc-100 pb-2 pl-2">
            {/* Y-axis labels */}
            <div className="absolute left-[-40px] top-0 bottom-0 flex flex-col justify-between text-[10px] text-zinc-400 py-2">
              <span>WEEK-16</span>
              <span>WEEK-12</span>
              <span>WEEK-4</span>
              <span>WEEK-0</span>
            </div>
            
            {/* X-axis labels */}
            <div className="absolute bottom-[-24px] left-2 right-0 flex justify-between text-[10px] text-zinc-400">
              <span>10</span>
              <span>20</span>
              <span>30</span>
              <span>40</span>
              <span>50</span>
              <span>60</span>
            </div>
            
            {/* Bars */}
            {Array.from({ length: 40 }).map((_, i) => {
              // Create a curve that goes down
              const height = 100 - (i * 1.5) - (Math.sin(i * 0.2) * 5);
              const isOptimal = i > 25;
              return (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm ${isOptimal ? 'bg-[#FFDAB9]' : 'bg-zinc-200'}`}
                  style={{ height: `${Math.max(20, height)}%` }}
                ></div>
              );
            })}
            
            {/* Optimal Results Phase Label */}
            <div className="absolute top-1/4 right-4 text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
              Optimal Results Phase
            </div>
          </div>
          
          <div className="mt-12 text-center text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Weight Loss Progress
          </div>
        </div>
        
        {/* Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full text-zinc-700 text-xs font-medium mb-8 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span>
            Calculator
          </div>
          
          <h2 className="text-4xl md:text-6xl font-medium text-zinc-900 leading-[1.1] tracking-tight mb-8">
            Guaranteed weight loss in 12 weeks
          </h2>
          
          <button className="bg-zinc-900 text-white px-6 py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors inline-flex items-center gap-2 mb-16">
            Calculate weight loss <ArrowUpRight className="w-4 h-4" />
          </button>
          
          <div>
            <div className="flex items-end gap-4 mb-2">
              <span className="text-7xl md:text-8xl font-medium text-zinc-900 tracking-tighter">16%</span>
              <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center mb-3">
                <ArrowDown className="w-5 h-5" />
              </div>
            </div>
            <p className="text-zinc-700 font-medium">You can lose weight in 4 months</p>
          </div>
        </div>
      </div>
    </section>
  );
}
