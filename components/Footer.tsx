'use client';

import Link from 'next/link';
import { MessageSquare, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-coolgrey-200">
      <div className="max-w-[1440px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-black tracking-tighter text-navy-900 mb-8">
              <span className="text-emerald-500">G.</span>HOME
            </div>
            <p className="text-coolgrey-500 text-xs font-light leading-relaxed uppercase tracking-wider mb-8">
              Excellence, discrétion et innovation culinaire au cœur de votre foyer depuis 2024.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-navy-900 hover:text-emerald-500 transition-colors">
                <MessageSquare className="w-6 h-6" strokeWidth={1.5} />
              </Link>
              <Link href="#" className="text-navy-900 hover:text-emerald-500 transition-colors">
                <Globe className="w-6 h-6" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          
          <div className="space-y-8">
            <h5 className="text-xs font-black uppercase tracking-[0.3em] text-navy-900">Découvrir</h5>
            <ul className="space-y-4">
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Nos Chefs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Savoir-Faire
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h5 className="text-xs font-black uppercase tracking-[0.3em] text-navy-900">Légal</h5>
            <ul className="space-y-4">
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Conditions
                </Link>
              </li>
              <li>
                <Link href="#" className="text-coolgrey-500 hover:text-emerald-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  Mentions
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h5 className="text-xs font-black uppercase tracking-[0.3em] text-navy-900">Contact</h5>
            <p className="text-coolgrey-500 text-xs font-bold uppercase tracking-widest">Paris • France</p>
            <p className="text-navy-900 text-xs font-black tracking-widest">concierge@gourmethome.com</p>
            <div className="pt-4">
              <button className="bg-navy-900 text-white px-6 py-4 w-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all">
                INSCRIPTION NEWSLETTER
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-10 border-t border-coolgrey-100 flex flex-col md:flex-row justify-between gap-6">
          <p className="text-[10px] text-coolgrey-400 font-bold uppercase tracking-widest">
            © 2024 Gourmet&apos;Home. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] text-coolgrey-400 font-bold uppercase tracking-widest">
            DESIGN BY EMERALD NAVY STUDIO
          </p>
        </div>
      </div>
    </footer>
  );
}
