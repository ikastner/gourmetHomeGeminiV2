'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Immersion() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 70%',
      }
    });

    tl.from('.immersion-image', {
      scale: 0.9,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
    .from('.immersion-content > *', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    }, '-=0.6');
  }, { scope: container });

  return (
    <section ref={container} className="pb-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="immersion-image aspect-video bg-coolgrey-100 overflow-hidden relative">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfHBcDE88tDAxtlrHYL0uV_FScqCB4bRUMUxLgNjWAO4y-ov9pf2lqrHLR2DsNrxERTAzFXK10HC-8ze8pl1K5Sb9OSP4bFgfTA18YGUT-kWMCt5DEo51bKOjCRI1HEnYBNsTlP70os57HftVhw_CeIsoOB3dPTiB_7vdUBw45ucPVUcVC7mn-wTsndVZexc0WTnKcY8MLTmltY5p46Hcrgt8LeSznPgelU20ruRg4lrb5yKsOce2ezTG6MA2bK3VrK9d57mvPxhPp" 
                alt="Chef interacting with ingredients" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy-900/10"></div>
            </div>
          </div>
          
          <div className="immersion-content lg:col-span-5 px-6">
            <h3 className="text-3xl font-black text-navy-900 mb-6 uppercase tracking-tighter">
              Immersion Totale
            </h3>
            <p className="text-coolgrey-600 font-light leading-relaxed mb-8">
              Plus qu&apos;un repas, nous offrons un spectacle culinaire. Observez la passion et la technique de nos chefs au plus près, dans le confort de votre maison.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-navy-900">
                <span className="w-2 h-2 bg-emerald-500"></span> Ingrédients Ultra-Frais
              </li>
              <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-navy-900">
                <span className="w-2 h-2 bg-emerald-500"></span> Technique de Précision
              </li>
              <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-navy-900">
                <span className="w-2 h-2 bg-emerald-500"></span> Partage & Pédagogie
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
