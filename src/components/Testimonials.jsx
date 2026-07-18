import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carousel = useRef();
  const [width, setWidth] = useState(0);
  
  // Menggunakan dragX untuk memantau posisi geser
  const dragX = useMotionValue(0);

  const reviews = [
    { 
      name: 'Sarah Amalia', 
      img: '/assets/castorice.png', 
      text: 'Hasil gambarnya sangat bagus dan sesuai dengan ekspektasi saya! Detailnya rapi sekali. Sangat direkomendasikan!', 
      stars: 5 
    },
    { 
      name: 'David Miller', 
      img: '/assets/evernight.png', 
      text: 'Super friendly and professional! The process was extremely smooth, updates were frequent, and the final piece is incredible.', 
      stars: 5 
    },
    { 
      name: 'Aditya Pratama', 
      img: '/assets/castorice2.png', 
      text: 'Komunikasi sangat mudah dan ramah. Mochi benar-benar bisa menghidupkan konsep karakter OC saya dengan sangat baik!', 
      stars: 5 
    },
    { 
      name: 'Emily Watson', 
      img: '/assets/evernight2.png', 
      text: 'The colors and lighting are absolutely magical. Hands down the best art commission experience I have ever had!', 
      stars: 5 
    },
  ];

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  // Fungsi untuk mendeteksi posisi kartu saat ini agar dots berubah
  const onDragEnd = () => {
    const x = dragX.get();
    // Menghitung index berdasarkan lebar kartu (di HP kartu memenuhi layar)
    const cardWidth = window.innerWidth < 768 ? window.innerWidth - 48 : 450;
    const newIndex = Math.round(Math.abs(x) / cardWidth);
    
    if (newIndex >= 0 && newIndex < reviews.length) {
      setActiveIndex(newIndex);
    }
  };

  return (
    <section id="testimonials" className="py-24 bg-white border-t-2 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4 text-center md:text-left">
          <div>
            <div className="inline-block px-3 py-1 bg-[#e6fa70] border-2 border-black text-black text-xs font-black uppercase tracking-wider mb-3 rounded-md shadow-[2px_2px_0px_0px_#000]">
              Testimoni Klien
            </div>
            <h2 className="text-[#5b5b5b] font-black text-3xl md:text-4xl">
              What My Clients Say <span className="text-[#7298c7] font-sans">+</span>
            </h2>
          </div>
          <span className="px-3 py-1.5 border-2 border-black bg-white text-[#5b5b5b] text-xs font-black uppercase tracking-wider hidden md:inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            Geser untuk melihat →
          </span>
        </div>

        {/* --- CAROUSEL CONTAINER --- */}
        <div className="relative">
          <motion.div 
            ref={carousel} 
            className="cursor-grab active:cursor-grabbing"
          >
            <motion.div
              drag="x"
              style={{ x: dragX }}
              dragConstraints={{ right: 0, left: -width }}
              onDragEnd={onDragEnd}
              className="flex gap-6 py-4"
            >
              {reviews.map((rev, i) => (
                <motion.div
                  key={i}
                  className="w-[calc(100vw-48px)] md:w-auto md:min-w-[450px] p-8 md:p-10 rounded-[2rem] bg-white border-2 border-black relative overflow-hidden group shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all duration-300"
                >
                  {/* Ikon Kutip Bergaya Pop Art */}
                  <Quote 
                    className="absolute -top-4 -right-4 w-24 h-24 text-gray-100 group-hover:text-[#f3d98f]/20 transition-colors duration-500" 
                    strokeWidth={1}
                  />

                  <div className="relative z-10">
                    {/* Bintang Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(rev.stars)].map((_, s) => (
                        <div key={s} className="w-6 h-6 rounded-md bg-[#f3d98f] border border-black flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                          <Star size={12} fill="black" className="text-black" />
                        </div>
                      ))}
                    </div>

                    {/* Teks Ulasan */}
                    <p className="text-[#5b5b5b] text-sm md:text-base leading-relaxed mb-8 italic font-bold min-h-[100px]">
                      "{rev.text}"
                    </p>

                    <div className="flex items-center gap-4 pt-4 border-t-2 border-dashed border-gray-200">
                      {/* Avatar Frame Stiker */}
                      <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <img 
                          src={rev.img} 
                          alt={rev.name} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <h4 className="text-black font-black text-sm">{rev.name}</h4>
                        <p className="text-[#7298c7] text-[10px] font-black uppercase tracking-wider">Client / Commissioner</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* --- NAVIGATION DOTS (Gaya Stiker Kotak) --- */}
        <div className="flex justify-center gap-3 mt-12">
          {reviews.map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{ 
                width: activeIndex === i ? 28 : 12,
                backgroundColor: activeIndex === i ? "#e6fa70" : "#ffffff",
              }}
              className="h-3 rounded-md border-2 border-black transition-colors duration-300 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;