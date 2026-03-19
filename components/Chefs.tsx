'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, Users } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chefs() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 60%',
      }
    });

    tl.from('.chef-image-container', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
    .from('.chef-quote', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.chef-content > *', {
      x: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    }, '-=0.8');
  }, { scope: container });

  return (
    <section ref={container} className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="chef-image-container aspect-[4/5] bg-coolgrey-200 overflow-hidden group relative">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfXJGXfWmXtFL14FQgjOKVozaA8v6VhgbJK6-eCgkHAdB4qaBlNhsxMj5ct58AUpzPphjPe9DahNCihxLgh5dev0LNYF6Ka8_gX2KPuoEEPIDbwoqZ_roNj36AjcKbBLHOBVyMlYPs5d4sDlEFZdfNa9tkpsXYdfLkDfIRsiJSiVIxLG6oGRS-6VZmRTadjX0uCN-rJ5_ElRd35AuiMCl8qu3UoYo7_ZJPu57ecfvX9LeLAB2QPlx9b7GQHQj14BjBYB4XIkOEtzvG" 
                alt="Chef in preparation" 
                fill
                className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="chef-quote absolute -bottom-10 -right-10 bg-emerald-500 text-white p-8 max-w-xs hidden md:block">
              <p className="text-sm italic font-light leading-relaxed">
                &quot;La précision n&apos;est pas une option, c&apos;est le langage par lequel nous exprimons le respect du produit.&quot;
              </p>
            </div>
          </div>
          
          <div className="chef-content order-1 lg:order-2">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              Nos Artistes
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-navy-900 uppercase tracking-tighter mb-10 leading-none">
              Des Maîtres <br/><span className="text-coolgrey-300">en Action</span>
            </h2>
            
            <div className="space-y-12">
              <div className="border-b border-coolgrey-200 pb-8 group cursor-pointer">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-2xl font-bold text-navy-900">Gormet Bons</h4>
                  <ArrowRight className="w-6 h-6 text-coolgrey-300 group-hover:text-emerald-500 transition-colors" />
                </div>
                <p className="text-coolgrey-500 font-light uppercase tracking-widest text-xs">
                  Spécialiste Gastronomie Méditerranéenne
                </p>
              </div>
              
              <div className="border-b border-coolgrey-200 pb-8 group cursor-pointer">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-2xl font-bold text-navy-900">Mark France</h4>
                  <ArrowRight className="w-6 h-6 text-coolgrey-300 group-hover:text-emerald-500 transition-colors" />
                </div>
                <p className="text-coolgrey-500 font-light uppercase tracking-widest text-xs">
                  Expert Haute Pâtisserie & Fusion
                </p>
              </div>
            </div>
            
            <button className="mt-16 flex items-center gap-4 group">
              <span className="bg-navy-900 text-white p-4 rounded-full group-hover:bg-emerald-500 transition-all">
                <Users className="w-5 h-5" />
              </span>
              <span className="font-bold text-sm uppercase tracking-widest text-navy-900">
                Voir tous nos Chefs
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
