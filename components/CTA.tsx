'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function CTA() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      }
    });

    tl.from('.cta-content > *', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-32 px-6">
      <div className="max-w-[1440px] mx-auto bg-navy-900 overflow-hidden relative">
        <div className="absolute inset-0 bg-navy-pattern opacity-20"></div>
        <div className="cta-content relative z-10 p-12 md:p-24 text-center">
          <span className="text-emerald-500 font-bold text-xs uppercase tracking-[0.4em] mb-6 block">
            Prenez rendez-vous
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-12 uppercase tracking-tighter leading-none">
            Votre Table <br/><span className="text-emerald-500">Vous Attend</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="bg-white text-navy-900 px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-emerald-500 hover:text-white transition-all">
              Réserver maintenant
            </button>
            <Link href="#" className="text-white border-b border-white/30 pb-2 text-sm font-bold uppercase tracking-widest hover:text-emerald-500 hover:border-emerald-500 transition-all">
              Catalogue Expériences
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
