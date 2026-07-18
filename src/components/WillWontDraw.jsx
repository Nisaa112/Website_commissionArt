import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';

const WillWontDraw = () => {
  const willDrawList = [
    'Female Character',
    'Fanart',
    'Couple',
    'Kemonomimi',
    'Original Character (OC)',
    'Chibi',
    'Simple Background',
  ];

  const wontDrawList = [
    'NSFW / 18+',
    'Heavy Gore',
    'Mecha / Robots',
    'Furry',
    'Elderly Character',
  ];

  return (
    <section id="will-wont-draw" className="py-24 bg-white border-t-2 border-black relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* --- JUDUL SECTION --- */}
        <div className="text-center mb-16 relative">
          <div className="inline-block relative">
            {/* Efek Text Shadow Bertumpuk ala Retro Pop */}
            <h2 className="text-4xl md:text-5xl font-black text-[#5b5b5b] tracking-tight relative z-10">
              Will Draw <span className="text-[#7298c7]">&</span> Won't Draw
            </h2>
            <div className="absolute -inset-1 bg-[#f3d98f] border-2 border-black -rotate-1 -z-10 rounded-lg px-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]" />
          </div>
        </div>

        {/* --- KARTU UTAMA (Mengikuti Desain Gambar) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#e6fa70] border-4 border-black p-8 md:p-12 rounded-[2rem] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
        >
          {/* Garis Border Putih di Bagian Dalam (Inner Outline) */}
          <div className="absolute inset-2 border-2 border-white rounded-[1.7rem] pointer-events-none opacity-80" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            
            {/* KANAN/KIRI: WILL DRAW */}
            <div>
              <div className="inline-block mb-6 border-b-4 border-black pb-1">
                <h3 className="text-2xl font-black text-black flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-black" />
                  Will Draw
                </h3>
              </div>

              <ul className="space-y-4">
                {willDrawList.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#5b5b5b] font-bold text-sm md:text-base">
                    <div className="w-6 h-6 rounded-lg bg-white border-2 border-black flex items-center justify-center text-[#7298c7] flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Check size={14} strokeWidth={4} />
                    </div>
                    <span>{index + 1}. {item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* KANAN/KIRI: WON'T DRAW */}
            <div>
              <div className="inline-block mb-6 border-b-4 border-black pb-1">
                <h3 className="text-2xl font-black text-black flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-black" />
                  Won't Draw
                </h3>
              </div>

              <ul className="space-y-4">
                {wontDrawList.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#5b5b5b] font-bold text-sm md:text-base">
                    <div className="w-6 h-6 rounded-lg bg-white border-2 border-black flex items-center justify-center text-red-500 flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <X size={14} strokeWidth={4} />
                    </div>
                    <span>{index + 1}. {item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* --- DEKORASI BINTANG DI SUDUT KANAN BAWAH --- */}
          <div className="absolute bottom-4 right-4 flex items-end gap-1 pointer-events-none select-none">
            {/* Bintang Besar */}
            <div className="w-10 h-10 border-2 border-[#7298c7] bg-white rounded-xl rotate-45 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles size={16} className="text-[#7298c7] -rotate-45" />
            </div>
            {/* Bintang Kecil */}
            <div className="w-6 h-6 border-2 border-[#7298c7] bg-white rounded-lg rotate-12 flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] mb-4">
              <Sparkles size={10} className="text-[#7298c7] -rotate-12" />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default WillWontDraw;