import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function TailoredPlan() {
  const products = [
    {
      title: "GLP-1 Injections",
      desc: "GLP-1s help reduce your brain's hunger signals to curb appetite",
      image: "https://picsum.photos/seed/smile/400/500",
      tag: "FDA APPROVED",
      isImage: true,
    },
    {
      title: "Semaglutide Injection",
      price: "Starting at $176 first month",
      image: "https://picsum.photos/seed/med1/400/500",
      tag: "BESTSELLER",
      isImage: false,
    },
    {
      title: "Compounded Sermorelin",
      price: "Starting at $96 per month",
      image: "https://picsum.photos/seed/med2/400/500",
      tag: "LIMITED STOCK",
      isImage: false,
    },
    {
      title: "Compounded Tirzepatide",
      price: "Starting at $249 per month",
      image: "https://picsum.photos/seed/med3/400/500",
      tag: "NEW",
      isImage: false,
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-full text-zinc-600 text-xs font-medium mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full"></span>
            Custom Wellness
          </div>
          <h2 className="text-4xl md:text-5xl font-medium text-zinc-900 leading-[1.1] tracking-tight max-w-md">
            A plan tailored by doctors. Built for results.
          </h2>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition-colors">
            <ChevronLeft className="w-5 h-5 text-zinc-600" />
          </button>
          <button className="w-10 h-10 rounded-full bg-[#FFDAB9] flex items-center justify-center hover:bg-[#ffcba4] transition-colors">
            <ChevronRight className="w-5 h-5 text-zinc-900" />
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-8 snap-x hide-scrollbar">
        {products.map((product, idx) => (
          <div key={idx} className="min-w-[280px] md:min-w-[320px] snap-start flex-shrink-0">
            {product.isImage ? (
              <div className="relative h-[420px] rounded-3xl overflow-hidden group">
                <Image src={product.image} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-zinc-900">
                  {product.tag}
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-medium text-white mb-2">{product.title}</h3>
                  <p className="text-white/80 text-sm">{product.desc}</p>
                </div>
              </div>
            ) : (
              <div className="h-[420px] bg-white rounded-3xl p-6 flex flex-col border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-6">
                  <div className="bg-zinc-100 px-3 py-1 rounded-full text-[10px] font-bold text-zinc-500 tracking-wider uppercase">
                    {product.tag}
                  </div>
                </div>
                
                <h3 className="text-xl font-medium text-zinc-900 text-center mb-6">{product.title}</h3>
                
                <div className="relative flex-grow flex items-center justify-center mb-6">
                  <div className="w-24 h-32 bg-zinc-100 rounded-lg relative overflow-hidden">
                    {/* Placeholder for medicine bottle */}
                    <div className="absolute inset-x-4 top-4 bottom-2 bg-white rounded-md shadow-sm border border-zinc-200"></div>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-zinc-300 rounded-t-sm"></div>
                  </div>
                </div>
                
                <div className="mt-auto">
                  <button className="w-full bg-zinc-900 text-white py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors mb-3">
                    Get Started
                  </button>
                  <p className="text-center text-xs text-zinc-500">{product.price}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
