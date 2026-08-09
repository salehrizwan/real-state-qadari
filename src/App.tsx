import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertySearch from './components/PropertySearch';
import FeaturedProperties from './components/FeaturedProperties';
import Commercial from './components/Commercial';
import Residential from './components/Residential';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import About from './components/About';
import AreasWeServe from './components/AreasWeServe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <Commercial />
      <Residential />
      <WhyChooseUs />
      <Services />
      <About />
      <AreasWeServe />
      <Contact />
      <Footer />
    </div>
  );
}
