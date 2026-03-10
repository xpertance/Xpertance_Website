import Hero from './components/Hero';
import Brands from './components/Brands';
import Products from './components/Products';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import CaseStudies from './components/CaseStudies';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      {/* <Brands /> */}
      <Products />
      <Features />
      <HowItWorks />
      <Stats />
      <CaseStudies />
      <Blog />
      <CTA />
      <Footer />
    </main>
  );
}