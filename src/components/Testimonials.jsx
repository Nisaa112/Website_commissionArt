import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carousel = useRef();
  const [width, setWidth] = useState(0);
  
  // Menggunakan dragX untuk memantau posisi geser
  const dragX = useMotionValue(0);

  const reviews = [
    { name: 'Hikari', img: '/assets/castorice.png', text: 'The artwork is absolutely stunning! Exactly what I imagined and more. Highly recommended!', stars: 5 },
    { name: 'Ren', img: '/assets/evernight.png', text: 'Super friendly and professional! The process was smooth and the result is perfect.', stars: 5 },
    { name: 'Yuki', img: '/assets/castorice2.png', text: 'Incredible attention to detail. Mochi really knows how to bring characters to life.', stars: 5 },
    { name: 'Aoi', img: '/assets/evernight2.png', text: 'The lighting and colors are just magical. Best commission experience ever!', stars: 5 },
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
    <section id="testimonials" className="py-24 bg-[#05050a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4 text-center md:text-left">
          <div>
            <h2 className="text-white font-serif text-3xl md:text-4xl mb-2">
              What My Clients Say <span className="text-purple-500 font-sans ml-1">+</span>
            </h2>
            <p className="text-gray-500 text-xs tracking-widest uppercase">Trusted by creators worldwide</p>
          </div>
          <span className="text-gray-700 text-[10px] uppercase tracking-widest italic hidden md:block">
            Drag to explore →
          </span>
        </div>

        {/* Carousel Container */}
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
              className="flex gap-6"
            >
              {reviews.map((rev, i) => (
                <motion.div
                  key={i}
                  // Responsive Width: 
                  // Di HP (Mobile): w-[calc(100vw-48px)] -> 1 kartu pas selayar hp
                  // Di Desktop: min-w-[450px]
                  className="w-[calc(100vw-48px)] md:w-auto md:min-w-[450px] p-8 md:p-10 rounded-[2.5rem] bg-[#0c0c1d] border border-white/5 relative overflow-hidden group transition-all duration-500 hover:border-purple-500/30 shrink-0"
                >
                  <Quote 
                    className="absolute -top-4 -right-4 w-24 h-24 text-purple-500/5 group-hover:text-purple-500/10 transition-colors duration-700" 
                    strokeWidth={1}
                  />

                  <div className="relative z-10">
                    <div className="flex gap-1 mb-6">
                      {[...Array(rev.stars)].map((_, s) => (
                        <Star key={s} size={12} fill="#facc15" className="text-yellow-500" />
                      ))}
                    </div>

                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 italic font-light min-h-[100px]">
                      "{rev.text}"
                    </p>

                    <div className="flex items-center gap-4">
                      <img 
                        src={rev.img} 
                        alt={rev.name} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-white/10" 
                      />
                      <div>
                        <h4 className="text-white font-bold text-sm">{rev.name}</h4>
                        <p className="text-purple-500/60 text-[10px] font-bold uppercase tracking-widest">Client</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Navigation Dots (Aktif mengikuti scroll) */}
        <div className="flex justify-center gap-2 mt-12">
          {reviews.map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{ 
                width: activeIndex === i ? 24 : 8,
                backgroundColor: activeIndex === i ? "#a855f7" : "#333" 
              }}
              className="h-1.5 rounded-full transition-colors duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;