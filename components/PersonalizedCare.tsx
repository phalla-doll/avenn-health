import Image from 'next/image';

export default function PersonalizedCare() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Abstract circular background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-zinc-200 rounded-full opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-zinc-200 rounded-full opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-zinc-200 rounded-full opacity-50"></div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-full text-zinc-600 text-xs font-medium mb-8 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full"></span>
          Personalized Care
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-zinc-900 leading-[1.1] tracking-tight mb-12">
          Designed around your body, goals, and lifestyle for results that last.
        </h2>
        
        <button className="bg-[#FFDAB9] text-zinc-900 px-6 py-3 rounded-full font-medium hover:bg-[#ffcba4] transition-colors">
          See if you are eligible
        </button>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-[15%] hidden lg:block">
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden shadow-lg transform -rotate-6">
          <Image src="https://picsum.photos/seed/woman/200/200" alt="User" fill className="object-cover" />
        </div>
        <div className="absolute -bottom-3 -right-3 bg-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">35 LBS ↓</div>
      </div>

      <div className="absolute bottom-20 right-[20%] hidden lg:block">
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden shadow-lg transform rotate-6">
          <Image src="https://picsum.photos/seed/man/200/200" alt="User" fill className="object-cover" />
        </div>
        <div className="absolute -bottom-3 -left-3 bg-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">41 LBS ↓</div>
      </div>
      
      {/* Decorative charts */}
      <div className="absolute top-1/3 right-[15%] hidden lg:flex items-end gap-1 h-12 opacity-30">
        {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
          <div key={i} className="w-1.5 bg-zinc-400 rounded-t-sm" style={{ height: `${h}%` }}></div>
        ))}
      </div>
      
      <div className="absolute bottom-1/3 left-[20%] hidden lg:flex items-center gap-2 opacity-30">
        <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
        <div className="w-8 h-[1px] bg-zinc-400"></div>
        <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
        <div className="w-8 h-[1px] bg-zinc-400"></div>
        <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
      </div>
    </section>
  );
}
