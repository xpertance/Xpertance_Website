import Hero from './components/Hero';
import Products from './components/Products';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import CaseStudies from './components/CaseStudies';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Products />
      <Features />
      <HowItWorks />
      {/* <CaseStudies /> */}
      {/* <Blog /> */}
      {/* <CTA /> */}
      <Footer />
    </main>
  );
}