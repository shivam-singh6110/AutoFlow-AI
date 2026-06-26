import { memo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Logos from './components/Logos.jsx';
import Features from './components/Features.jsx';
import Dashboard from './components/Dashboard.jsx';
import Benefits from './components/Benefits.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import CTA from './components/CTA.jsx';
import Footer from './components/Footer.jsx';
import PageLoader from './components/PageLoader.jsx';

const MemoizedNavbar = memo(Navbar);
const MemoizedHero = memo(Hero);
const MemoizedLogos = memo(Logos);
const MemoizedFeatures = memo(Features);
const MemoizedDashboard = memo(Dashboard);
const MemoizedBenefits = memo(Benefits);
const MemoizedTestimonials = memo(Testimonials);
const MemoizedFAQ = memo(FAQ);
const MemoizedCTA = memo(CTA);
const MemoizedFooter = memo(Footer);

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <PageLoader onComplete={() => setLoaded(true)} />
      <div className={loaded ? 'page-enter' : 'opacity-0'}>
        <header>
          <MemoizedNavbar />
        </header>

        <main>
          <section aria-labelledby="hero-heading">
            <MemoizedHero />
          </section>

          <section aria-labelledby="logos-heading">
            <MemoizedLogos />
          </section>

          <section id="features" aria-labelledby="features-heading">
            <MemoizedFeatures />
          </section>

          <section id="dashboard" aria-labelledby="dashboard-heading">
            <MemoizedDashboard />
          </section>

          <section id="benefits" aria-labelledby="benefits-heading">
            <MemoizedBenefits />
          </section>

          <section aria-labelledby="testimonials-heading">
            <MemoizedTestimonials />
          </section>

          <section id="pricing" aria-labelledby="pricing-heading">
            <Pricing />
          </section>

          <section id="faq" aria-labelledby="faq-heading">
            <MemoizedFAQ />
          </section>

          <section id="cta" aria-labelledby="cta-heading">
            <MemoizedCTA />
          </section>
        </main>

        <footer>
          <MemoizedFooter />
        </footer>
      </div>
    </>
  );
}
