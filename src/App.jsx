import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import WillWontDraw from './components/WillWontDraw';
import Pricing from './components/Pricing';
import TermsOfService from './components/TermsOfService';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    // Tambahkan pembungkus ini untuk mengunci scroll horizontal
    <div className="w-full overflow-x-hidden relative bg-white">
      <Navbar />
      <Hero />
      <Gallery />
      <WillWontDraw />
      <Pricing />
      <TermsOfService />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;