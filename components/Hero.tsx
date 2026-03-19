'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.hero-line', {
      scaleX: 0,
      transformOrigin: 'left',
      duration: 0.8,
      ease: 'power3.out',
    })
    .from('.hero-title span', {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-desc', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-btn', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-image', {
      scale: 1.1,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
    }, 0)
    .from('.hero-badge', {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.5)',
    }, '-=0.6');
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-[870px] flex items-center px-6 overflow-hidden bg-white pt-24">
      <div className="grid lg:grid-cols-12 gap-0 max-w-[1440px] mx-auto w-full items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-center py-20 pr-12 z-10">
          <div className="hero-line w-12 h-1 bg-emerald-500 mb-8"></div>
          <h1 className="hero-title text-6xl md:text-8xl font-black text-navy-900 leading-[0.9] mb-8 tracking-tighter uppercase overflow-hidden">
            <span className="block">Votre Chef</span>
            <span className="block text-emerald-600">Privé,</span>
            <span className="block">Votre Expérience</span>
            <span className="block">Parfaite</span>
          </h1>
          <p className="hero-desc text-lg md:text-xl text-coolgrey-600 max-w-md mb-12 leading-relaxed font-light">
            Redéfinissez l&apos;excellence culinaire. La haute gastronomie s&apos;installe chez vous pour vos événements les plus exclusifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="hero-btn bg-navy-900 text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-emerald-600 transition-all flex items-center justify-center gap-3">
              Réserver un Chef
              <ArrowUpRight className="w-5 h-5 text-emerald-500" />
            </button>
            <button className="hero-btn border-b-2 border-navy-900 text-navy-900 px-2 py-5 font-bold uppercase tracking-widest text-sm hover:text-emerald-600 hover:border-emerald-600 transition-all">
              Explorer les Menus
            </button>
          </div>
        </div>
        <div className="lg:col-span-7 relative h-[600px] lg:h-auto">
          <div className="absolute inset-0 bg-coolgrey-100 -right-20"></div>
          <div className="hero-image relative w-full h-full overflow-hidden">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAad3OKY1L0RxYAZhzBrJEvFFttOMTb_pPnaTimRb4BiL8MKQ9be7FyhAvb0SMf8L0p6bsITw0d3vCcHsTAwhixJEyKBgQqwpImIdLWay8E691jmYbbCcMbwQy6PwXzIpq-aqkBdsCIwJAyfXxUkm-fVx6YNrz3JZm4qFxBNNPAfxOrYzbOxQfNS6yGudSPKbg4XQxSg86eNUy9x20WaLf6QFyafUwAGiHCG5-SatbtqmQJWkJqT7QBiichVZC-YF7rpRN0IGotWeuj" 
              alt="Gourmet plated dish" 
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hero-badge absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
            <div className="bg-navy-900 text-white p-10 aspect-square flex flex-col justify-center items-center text-center">
              <span className="text-5xl font-black text-emerald-500 mb-2">100+</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Chefs Étoilés</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
