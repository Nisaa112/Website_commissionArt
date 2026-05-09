import { motion } from 'framer-motion';
import { Sparkles, ChevronRight, Mail, MessageSquare } from 'lucide-react';

// SVG Ikon Brand (Manual agar tidak error)
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z"/></svg>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#05050a]">
      {/* --- LATAR BELAKANG --- */}
      <div className="absolute top-[10%] -left-[5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[5%] right-[5%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Sidebar Sosial Media (Elegance) */}
      <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col gap-8 z-30">
        {[
          { icon: <TwitterIcon />, link: "#" },
          { icon: <InstagramIcon />, link: "#" },
          { icon: <MessageSquare size={18} />, link: "#" },
          { icon: <Mail size={18} />, link: "#" },
        ].map((social, i) => (
          <a key={i} href={social.link} className="text-gray-600 hover:text-purple-400 transition-all duration-300 transform hover:-translate-x-1">
            {social.icon}
          </a>
        ))}
        <div className="w-[1px] h-20 bg-gradient-to-b from-gray-800 to-transparent mx-auto mt-2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* --- SISI KIRI: TEXT (Elegan & Proporsional) --- */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                Mochi Niuu's Art Commission <Sparkles size={12} className="animate-pulse" />
              </div>

              <h1 className="text-4xl md:text-6xl font-serif text-white leading-[1.2] mb-6 tracking-tight">
                Bringing Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 font-sans font-black italic">
                  Characters
                </span> <br />
                To Life.
              </h1>

              <p className="text-gray-500 text-sm md:text-base max-w-sm mb-10 leading-relaxed font-medium">
                High quality anime illustrations for VTubers, OC creators, and everyone who loves anime art.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-full shadow-lg shadow-purple-500/20"
                >
                  Order Commission
                </motion.button>
                
                <button className="px-8 py-4 bg-transparent border border-white/10 text-white font-bold text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-white/5 transition-all">
                  View Portfolio ✦
                </button>
              </div>

              {/* Dekorasi Tambahan */}
              <p className="mt-12 text-gray-700 font-serif italic text-sm">
                Let's create something <span className="text-pink-500/50">amazing together!</span>
              </p>
            </motion.div>
          </div>

          {/* --- SISI KANAN: GAMBAR HERO (Dibuat SUPER BESAR) --- */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative w-full flex justify-center lg:justify-end"
            >
              {/* Efek Glow di belakang karakter */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
              
              {/* Gambar Karakter - Digedein pake scale-150 pada layar besar */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-full"
              >
                <img 
                  src="/assets/heroCharacter.png" 
                  alt="Hero Character" 
                  className="w-full h-auto drop-shadow-[0_0_80px_rgba(168,85,247,0.2)] 
                             scale-110 md:scale-125 lg:scale-120 transform origin-center lg:translate-x-6" 
                />
                
                {/* Dekoratif Sparkle Melayang */}
                <div className="absolute top-1/4 -left-10 text-purple-500/40 animate-pulse text-2xl">✦</div>
                <div className="absolute bottom-1/3 -right-5 text-pink-500/40 animate-bounce text-xl">✦</div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Dekorasi Garis Halus di Bawah */}
      <div className="absolute bottom-8 left-0 w-full opacity-20 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6">
           <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;