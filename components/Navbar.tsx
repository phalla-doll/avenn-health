import Link from 'next/link';
import { User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 text-white">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-semibold tracking-tight">avenn</Link>
        <div className="hidden md:flex items-center gap-4 text-sm opacity-80">
          <button className="hover:opacity-100">En</button>
          <button className="hover:opacity-100">Ru</button>
        </div>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link href="#" className="hover:opacity-80">Shop</Link>
        <Link href="#" className="hover:opacity-80">What We Treat</Link>
        <Link href="#" className="hover:opacity-80">Science</Link>
        <Link href="#" className="hover:opacity-80">About Us</Link>
        <Link href="#" className="hover:opacity-80">Stories</Link>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors">
          Get Started
        </button>
        <button className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
          <User className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}
