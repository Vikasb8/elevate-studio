import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <main className="relative z-10 w-full min-h-screen overflow-x-hidden flex flex-col gap-[120px] md:gap-[180px] lg:gap-[240px] pb-[120px]">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <CTA />
      <Footer />
    </main>
  );
};

export default HomePage;
