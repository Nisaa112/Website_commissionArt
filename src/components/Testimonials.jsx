import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [width, setWidth] = useState(0);
  const carousel = useRef();

  const reviews = [
    { name: 'Hikari', img: '/assets/castorice.png', text: 'The artwork is absolutely stunning! Exactly what I imagined and more. Highly recommended!', stars: 5 },
    { name: 'Ren', img: '/assets/evernight.png', text: 'Super friendly and professional! The process was smooth and the result is perfect.', stars: 5 },
    { name: 'Yuki', img: '/assets/castorice2.png', text: 'Incredible attention to detail. Mochi really knows how to bring characters to life.', stars: 5 },
    { name: 'Aoi', img: '/assets/evernight2.png', text: 'The lighting and colors are just magical. Best commission experience ever!', stars: 5 },
  ];

  useEffect(() => {
    // Menghitung batas drag agar tidak geser ke area kosong
    setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-[#05050a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white font-serif text-3xl md:text-4xl mb-2">
              What My Clients Say <span className="text-purple-500 font-sans ml-1">+</span>
            </h2>
            <p className="text-gray-500 text-sm tracking-widest uppercase">Trusted by creators worldwide</p>
          </motion.div>
          
          <div className="hidden md:flex gap-2">
             <span className="text-gray-600 text-xs italic">Drag to explore →</span>
          </div>
        </div>

        {/* Carousel Container */}
        <motion.div ref={carousel} className="cursor-grab active:cursor-grabbing overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-6"
            style={{ width: "max-content" }}
          >
            {reviews.map((rev, i) => (
              <motion.div
                key={i}
                className="min-w-[320px] md:min-w-[450px] p-8 rounded-[2.5rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/5 relative overflow-hidden group hover:border-purple-500/30 transition-colors duration-500"
              >
                {/* Decorative Quote Icon */}
                <Quote 
                  className="absolute -top-4 -right-4 w-24 h-24 text-purple-500/5 group-hover:text-purple-500/10 transition-colors duration-700" 
                  strokeWidth={1}
                />

                <div className="relative z-10">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(rev.stars)].map((_, s) => (
                      <Star key={s} size={14} fill="#facc15" className="text-yellow-500 shadow-xl" />
                    ))}
                  </div>

                  {/* Feedback Text */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-8 italic font-light">
                    "{rev.text}"
                  </p>

                  {/* Client Profile */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-500 blur-md opacity-0 group-hover:opacity-40 transition-opacity rounded-full" />
                      <img 
                        src={rev.img} 
                        alt={rev.name} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-white/10 relative z-10" 
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wide">{rev.name}</h4>
                      <p className="text-purple-500/60 text-[10px] font-bold uppercase tracking-tighter">Verified Client</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Navigation Dots (Dekoratif) */}
        <div className="flex justify-center gap-3 mt-12">
            <motion.div 
              animate={{ width: [8, 24, 8] }} 
              transition={{ repeat: Infinity, duration: 3 }}
              className="h-1 bg-purple-600 rounded-full" 
            />
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <div className="w-1 h-1 bg-white/20 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;