'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Process() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 70%',
      }
    });

    tl.from('.process-header', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
    .from('.process-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    }, '-=0.4');
  }, { scope: container });

  return (
    <section ref={container} className="py-32 bg-coolgrey-100">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="process-header flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              Processus Signature
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-navy-900 uppercase tracking-tighter">
              De l&apos;idée à <span className="text-coolgrey-400">l&apos;assiette</span>
            </h2>
          </div>
          <p className="text-coolgrey-500 max-w-xs text-sm font-light leading-relaxed">
            Trois étapes simples pour transformer votre salle à manger en destination gastronomique.
          </p>
        </div>
        
        <div className="grid md:grid-cols-12 gap-12">
          <div className="process-card md:col-span-4 bg-white p-12 border-l-4 border-emerald-500">
            <span className="text-6xl font-black text-coolgrey-100 mb-8 block">01</span>
            <h4 className="text-xl font-bold uppercase tracking-widest mb-6 text-navy-900">Consultation</h4>
            <p className="text-coolgrey-600 font-light leading-relaxed">
              Dialogue direct avec votre chef pour concevoir une proposition gastronomique qui reflète votre identité.
            </p>
          </div>
          
          <div className="process-card md:col-span-5 bg-navy-900 text-white p-12 mt-12 md:mt-24">
            <span className="text-6xl font-black text-navy-800 mb-8 block">02</span>
            <h4 className="text-xl font-bold uppercase tracking-widest mb-6 text-emerald-500">L&apos;Expérience</h4>
            <p className="text-coolgrey-300 font-light leading-relaxed">
              Préparation live dans votre cuisine. Observez la précision des gestes et la transformation des produits bruts.
            </p>
          </div>
          
          <div className="process-card md:col-span-3 bg-white p-12 self-start border-t-4 border-navy-900">
            <span className="text-6xl font-black text-coolgrey-100 mb-8 block">03</span>
            <h4 className="text-xl font-bold uppercase tracking-widest mb-6 text-navy-900">Dégustation</h4>
            <p className="text-coolgrey-600 font-light leading-relaxed">
              Service à table complet, accord mets-vins et cuisine rendue impeccable en fin de soirée.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
