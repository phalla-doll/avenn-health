import Image from 'next/image';

export default function ClinicallyProven() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-20">
      <div className="inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-full text-zinc-600 text-xs font-medium mb-8 uppercase tracking-wider">
        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full"></span>
        Observed Stats
      </div>
      
      <h2 className="text-4xl md:text-5xl font-medium text-zinc-900 leading-[1.1] tracking-tight mb-16 max-w-md">
        Master your health with clinically proven test
      </h2>
      
      <div className="relative h-[300px] md:h-[400px] w-full mb-12">
        {/* Abstract Barcode Graphic */}
        <div className="absolute inset-0 flex items-center justify-between opacity-30">
          {Array.from({ length: 60 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-[1px] md:w-0.5 h-full ${i % 3 === 0 ? 'bg-[#FFDAB9]' : i % 5 === 0 ? 'bg-blue-300' : 'bg-zinc-400'}`}
              style={{ 
                transform: `rotate(${Math.sin(i) * 5}deg)`,
                height: `${60 + Math.random() * 40}%`
              }}
            ></div>
          ))}
        </div>
        
        {/* Floating Images */}
        <div className="absolute top-[10%] right-[15%] w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-xl z-10">
          <Image src="https://picsum.photos/seed/smile2/400/400" alt="Patient" fill className="object-cover" />
        </div>
        <div className="absolute bottom-[10%] left-[15%] w-24 h-24 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-xl z-10">
          <Image src="https://picsum.photos/seed/man2/400/400" alt="Patient" fill className="object-cover" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-16">
        <p className="text-zinc-500 font-medium">Our biomarkers diagnostic tests</p>
        <div>
          <p className="text-zinc-600 mb-8 max-w-md">
            Crafted by leading scientists at top research institutions, our biomarker tests set new standards in innovation and excellence.
          </p>
          <div className="flex items-center gap-6 opacity-40 grayscale">
            {/* Logos placeholders */}
            <div className="h-6 w-20 bg-zinc-400 rounded"></div>
            <div className="h-6 w-24 bg-zinc-400 rounded"></div>
            <div className="h-6 w-16 bg-zinc-400 rounded"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
