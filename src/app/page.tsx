import type { Metadata } from 'next';
import { Crew } from '@/components/Crew';
import { Facts } from '@/components/Facts';
import { Fight } from '@/components/Fight';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Skies } from '@/components/Skies';
import { Steps } from '@/components/Steps';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Steps />
        <Fight />
        <Crew />
        <Skies />
        <Facts />
      </main>
      <Footer />
    </>
  );
}
