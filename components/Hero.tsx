import Image from 'next/image';
import Navbar from './Navbar';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] rounded-b-[2.5rem] overflow-hidden bg-zinc-900">
      <Image
        src="https://picsum.photos/seed/fitness/1920/1080"
        alt="Hero background"
        fill
        className="object-cover opacity-60"
        priority
      />
      <Navbar />
      
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-12 lg:p-20 pt-32">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl lg:text-[110px] font-medium text-white leading-[1.05] tracking-tight">
            Smart<br />And Simple
          </h1>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-auto">
          <div className="max-w-sm text-white/80 text-sm md:text-base">
            <p className="mb-8 text-lg leading-relaxed">
              We connect you with licensed medical providers who can recommend customized treatment plans including prescription treatments.
            </p>
            <div className="flex flex-col items-start">
              <button className="bg-[#FFDAB9] text-zinc-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#ffcba4] transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-xl shadow-[#FFDAB9]/20">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="mt-4 text-xs font-medium text-white/60 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                Takes only 2 minutes
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white/90 text-xs font-medium mb-4 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-[#FFDAB9] rounded-full"></span>
              Custom Wellness
            </div>
            <h2 className="text-5xl md:text-7xl font-medium text-white leading-[1.1] tracking-tight">
              Health<br />Solutions
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
