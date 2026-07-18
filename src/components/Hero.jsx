import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mail, MessageSquare } from 'lucide-react';

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z"/></svg>
);

const Hero = () => {
  // Daftar gambar hero untuk pergantian bergiliran
  const heroImages = [
    '/assets/heroCharacter.png',
    '/assets/heroCharacter2.png'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000); // Berganti setiap 4 detik
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      {/* Sidebar Sosial Media */}
      <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col gap-6 z-30">
        {[
          { icon: <TwitterIcon />, link: "#" },
          { icon: <InstagramIcon />, link: "#" },
          { icon: <MessageSquare size={18} className="stroke-[2.5]" />, link: "#" },
          { icon: <Mail size={18} className="stroke-[2.5]" />, link: "#" },
        ].map((social, i) => (
          <a 
            key={i} 
            href={social.link} 
            className="w-10 h-10 flex items-center justify-center bg-white border-2 border-black text-[#5b5b5b] hover:bg-[#e6fa70] hover:text-black transition-all duration-100 transform hover:-translate-x-1 shadow-[2px_2px_0px_0px_#000]"
          >
            {social.icon}
          </a>
        ))}
        <div className="w-[2px] h-20 bg-black mx-auto mt-2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* SISI KIRI: TEXT */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e6fa70] border-2 border-black text-black text-xs font-bold uppercase tracking-wider mb-8 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Mochi Niuu's Art Commission <Sparkles size={12} className="animate-pulse" />
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-[#5b5b5b] leading-[1.2] mb-6 tracking-tight">
                Bringing Your <br />
                <span className="inline-block px-4 py-1 my-1 bg-[#7298c7] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-1 font-sans font-black italic">
                  Characters
                </span> <br />
                To Life.
              </h1>

              <p className="text-[#5b5b5b] text-sm md:text-base max-w-sm mb-10 leading-relaxed font-bold">
                High quality anime illustrations for VTubers, OC creators, and everyone who loves anime art.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-[#f3d98f] hover:bg-[#e6fa70] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-colors"
                >
                  Order Commission
                </motion.button>
                
                <button className="px-8 py-4 bg-white hover:bg-gray-100 text-[#5b5b5b] font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                  View Portfolio ✦
                </button>
              </div>

              <p className="mt-12 text-[#5b5b5b] font-bold italic text-sm">
                Let's create something <span className="text-[#7298c7] underline">amazing together!</span>
              </p>
            </motion.div>
          </div>

          {/* SISI KANAN: GAMBAR HERO DENGAN EFEK JIGGLY */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl flex justify-center lg:justify-end">
              
              {/* Latar Belakang Lingkaran Kuning Bermotif Outline/Stiker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[#f3d98f] rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -z-10" />
              
              <div className="relative z-10 w-full min-h-[450px] flex items-center justify-center">
                
                {/* 
                  Gambar tunggal dengan animasi 'jiggly' melayang halus (float/sway).
                  Sebab tidak menggunakan AnimatePresence, pergantian src gambar terjadi secara instan tanpa efek transisi.
                */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 3, -7, 0],
                    rotate: [0, 1.5, -1.5, 1, 0]
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="w-full flex justify-center"
                >
                  <img 
                    src={heroImages[currentImageIndex]} 
                    alt="Hero Character" 
                    className="w-[85%] h-auto drop-shadow-[0_0_12px_rgba(0,0,0,0.15)] filter saturate-110" 
                  />
                </motion.div>
                
                {/* Dekorasi Sparkle */}
                <div className="absolute top-10 left-0 bg-[#e6fa70] text-black border-2 border-black font-black p-2 rounded-lg rotate-12 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">✦ NICE!</div>
                <div className="absolute bottom-10 right-0 bg-[#7298c7] text-white border-2 border-black font-black p-2 rounded-lg -rotate-12 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">✦ POP</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;