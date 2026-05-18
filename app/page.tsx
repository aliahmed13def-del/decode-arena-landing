import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AdminPreview from './components/AdminPreview';
import Showcase from './components/Showcase';
import Pricing from './components/Pricing';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'DecodeArena — Competitive Event Platform',
  description: 'Self-hosted puzzle hunt and CTF competition platform. Real-time leaderboards, multi-trail scoring, admin controls. Deploy in minutes.',
};

export default function Home() {
  return (
    <main className="noise">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <AdminPreview />
      <Showcase />
      <CTABanner />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
