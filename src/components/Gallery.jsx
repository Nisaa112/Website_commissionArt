import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    '/assets/galeri1.png',
    '/assets/galeri2.png',
    '/assets/galeri3.png',
    '/assets/galeri7.png',
    '/assets/galeri5.png',
    '/assets/galeri6.png',
  ];

  const duplicatedImages = [...images, ...images];

  return (
    <section id="gallery" className="py-24 bg-white border-t-2 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-[#5b5b5b] flex items-center gap-2">
            Featured Works <span className="text-[#7298c7] text-xl">✦✦</span>
          </h2>
        </div>
        <button className="px-4 py-2 border-2 border-black bg-[#f3d98f] text-black font-black text-xs rounded-lg hover:bg-[#e6fa70] transition-colors shadow-[2px_2px_0px_0px_#000]">
          View All Works <span>→</span>
        </button>
      </div>

      {/* Container Slider */}
      <div className="relative flex">
        <motion.div
          className="flex gap-8 flex-nowrap"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              duration: 25,
              ease: "linear",
              repeat: Infinity,
            },
          }}
          whileHover={{ transition: { duration: 0 } }} 
          style={{ width: "fit-content" }}
        >
          {duplicatedImages.map((img, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 group cursor-pointer py-4"
            >
              {/* Box Frame Pop Style */}
              <div className="w-64 h-80 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-black relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 group-hover:translate-y-[-4px] group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white">
                <img 
                  src={img} 
                  alt={`Artwork ${index}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                
                {/* Overlay tipis saat hover */}
                <div className="absolute inset-0 bg-black/5 opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;