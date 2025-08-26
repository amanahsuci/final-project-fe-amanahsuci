'use client'

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/section/HeroSection';
import JoinSection from '@/components/section/JoinSection';
import MovieSection from '@/components/section/MovieSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <JoinSection />
        <MovieSection />
      </main>
      <Footer />
    </>
  );
}