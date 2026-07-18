import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Contact from './components/Contact';
import TermsOfService from './components/TermsOfService';
import WillWontDraw from './components/WillWontDraw';

function App() {
  return (
    <div className="bg-[#0c0c14] min-h-screen text-white font-sans selection:bg-pink-500">
      <Navbar />
      <Hero />
      <Gallery />
      <Pricing />
      <TermsOfService/>
      <WillWontDraw/>
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;