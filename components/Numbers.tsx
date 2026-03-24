export default function Numbers() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-20">
      <div className="inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-full text-zinc-600 text-xs font-medium mb-8 uppercase tracking-wider">
        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full"></span>
        Observed Stats
      </div>
      
      <h2 className="text-4xl md:text-5xl font-medium text-zinc-900 leading-[1.1] tracking-tight mb-12 max-w-md">
        Numbers that speak for themselves
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-[#E8ECEF] rounded-3xl p-8 md:p-12 flex flex-col justify-between">
          <div className="inline-flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full text-zinc-600 text-xs font-medium mb-12 w-fit uppercase tracking-wider">
            2025 Health Survey
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <p className="text-zinc-500 text-sm mb-4">Average body weight loss in 4 months</p>
              <p className="text-6xl md:text-8xl font-medium text-zinc-900 tracking-tighter">11.6%</p>
            </div>
            <div>
              <p className="text-zinc-500 text-sm mb-4">Feel positive about their journey</p>
              <p className="text-6xl md:text-8xl font-medium text-zinc-900 tracking-tighter">90%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-[#FFDAB9] rounded-3xl p-8 md:p-12 flex flex-col justify-between">
          <h3 className="text-2xl md:text-3xl font-medium text-zinc-900 leading-tight mb-12">
            Begin your medically-led journey today!
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-zinc-800">
              <div className="w-5 h-5 rounded-full border border-zinc-800 flex items-center justify-center">
                <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
              </div>
              No insurance required
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-800">
              <div className="w-5 h-5 rounded-full border border-zinc-800 flex items-center justify-center">
                <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
              </div>
              Unlimited 24/7 support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
