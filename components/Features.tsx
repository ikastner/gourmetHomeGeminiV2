'use client';

import { useRef } from 'react';
import { Utensils, Edit3, ShieldCheck, Leaf } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Features() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.feature-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-20 bg-navy-900 text-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-navy-700">
          <div className="feature-card p-10 border-r border-navy-700 group hover:bg-navy-800 transition-colors">
            <Utensils className="w-10 h-10 text-emerald-500 mb-6" strokeWidth={1.5} />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4">Excellence</h3>
            <p className="text-coolgrey-400 text-sm font-light leading-relaxed">
              Chefs sélectionnés selon les standards les plus rigoureux du guide Michelin.
            </p>
          </div>
          <div className="feature-card p-10 border-r border-navy-700 group hover:bg-navy-800 transition-colors">
            <Edit3 className="w-10 h-10 text-emerald-500 mb-6" strokeWidth={1.5} />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4">Sur Mesure</h3>
            <p className="text-coolgrey-400 text-sm font-light leading-relaxed">
              Chaque menu est une page blanche, adaptée à vos restrictions et désirs.
            </p>
          </div>
          <div className="feature-card p-10 border-r border-navy-700 group hover:bg-navy-800 transition-colors">
            <ShieldCheck className="w-10 h-10 text-emerald-500 mb-6" strokeWidth={1.5} />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4">Discrétion</h3>
            <p className="text-coolgrey-400 text-sm font-light leading-relaxed">
              Un service invisible mais présent, respectant l&apos;intimité de votre foyer.
            </p>
          </div>
          <div className="feature-card p-10 group hover:bg-navy-800 transition-colors">
            <Leaf className="w-10 h-10 text-emerald-500 mb-6" strokeWidth={1.5} />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4">Produits</h3>
            <p className="text-coolgrey-400 text-sm font-light leading-relaxed">
              Sourcing direct producteur pour une fraîcheur et une qualité inégalées.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
