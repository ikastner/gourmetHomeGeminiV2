'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-coolgrey-200">
      <div className="flex justify-between items-center max-w-[1440px] mx-auto px-6 py-4">
        <div className="text-2xl font-black tracking-tighter text-navy-900 flex items-center gap-1">
          <span className="text-emerald-500">G.</span>HOME
        </div>
        <div className="hidden md:flex items-center space-x-10">
          <Link href="#" className="text-navy-900 font-bold text-sm tracking-widest uppercase border-b-2 border-emerald-500">
            Accueil
          </Link>
          <Link href="#" className="text-coolgrey-500 hover:text-navy-900 font-medium text-sm tracking-widest uppercase transition-colors">
            Expériences
          </Link>
          <Link href="#" className="text-coolgrey-500 hover:text-navy-900 font-medium text-sm tracking-widest uppercase transition-colors">
            Chefs
          </Link>
          <Link href="#" className="text-coolgrey-500 hover:text-navy-900 font-medium text-sm tracking-widest uppercase transition-colors">
            Blog
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-navy-900 text-white px-8 py-3 rounded-none font-bold text-xs uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all">
            Devis Express
          </button>
        </div>
      </div>
    </nav>
  );
}
