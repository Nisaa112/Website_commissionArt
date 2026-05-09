import { motion } from 'framer-motion';

const Gallery = () => {
  // Array aset gambar
  const images = [
    '/assets/castorice.png',
    '/assets/cyrene.png',
    '/assets/castorice2.png',
    '/assets/evernight.png',
    '/assets/hyacine.png',
    '/assets/evernight2.png',
  ];

  // Kita duplikasi array-nya agar pergeserannya terlihat tidak terputus (infinite)
  const duplicatedImages = [...images, ...images];

  return (
    <section id="gallery" className="py-24 bg-[#05050a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-white flex items-center gap-2">
            Featured Works <span className="text-purple-500 text-xl">✦✦</span>
          </h2>
        </div>
        <button className="text-gray-500 text-xs hover:text-purple-400 transition-colors flex items-center gap-2">
          View All Works <span>→</span>
        </button>
      </div>

      {/* Container Slider */}
      <div className="relative flex">
        <motion.div
          className="flex gap-6 flex-nowrap"
          animate={{
            x: ["0%", "-50%"], // Bergeser dari awal ke tengah (karena array diduplikasi)
          }}
          transition={{
            x: {
              duration: 25, // Kecepatan geser (makin besar makin lambat)
              ease: "linear",
              repeat: Infinity,
            },
          }}
          // Berhenti saat mouse di atas gambar
          whileHover={{ transition: { duration: 0 } }} 
          style={{ width: "fit-content" }}
        >
          {duplicatedImages.map((img, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 group cursor-pointer"
            >
              {/* Ukuran Gambar */}
              <div className="w-64 h-80 lg:w-72 lg:h-96 rounded-3xl overflow-hidden border border-white/10 relative shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:border-purple-500/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                <img 
                  src={img} 
                  alt={`Artwork ${index}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Efek Overlay Gelap saat tidak di-hover */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Efek Cahaya (Glow) di bawah saat hover */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigasi Titik Bawah (Opsional - Hanya Dekorasi) */}
      {/* <div className="flex justify-center gap-2 mt-12">
          <div className="w-8 h-1 bg-purple-600 rounded-full" />
          <div className="w-2 h-1 bg-white/10 rounded-full" />
          <div className="w-2 h-1 bg-white/10 rounded-full" />
      </div> */}
    </section>
  );
};

export default Gallery;