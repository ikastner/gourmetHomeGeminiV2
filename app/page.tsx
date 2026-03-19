import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Process } from '@/components/Process';
import { Chefs } from '@/components/Chefs';
import { Immersion } from '@/components/Immersion';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Process />
      <Chefs />
      <Immersion />
      <CTA />
      <Footer />
    </main>
  );
}
