import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: 'SKETCH',
      price: '10',
      desc: 'Clean sketch lineart',
      features: ['Bust Up', 'Simple Background', '1 Revision', '3-5 Days Delivery'],
      img: '/assets/castorice.png'
    },
    {
      name: 'HALF BODY',
      price: '35',
      popular: true,
      desc: 'Detailed half body',
      features: ['Half Body', 'Simple/Gradient Background', '2 Revisions', '5-7 Days Delivery'],
      img: '/assets/evernight.png'
    },
    {
      name: 'FULL ILLUSTRATION',
      price: '80',
      desc: 'Full body illustration',
      features: ['Full Body', 'Detailed Background', '3 Revisions', '7-14 Days Delivery'],
      img: '/assets/hyacine.png'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#05050a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-white font-serif text-3xl mb-16 flex items-center justify-center gap-3">
          <span className="text-purple-500 font-sans">✦✦</span> Commission Pricing <span className="text-purple-500 font-sans">✦✦</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className={`relative rounded-3xl overflow-hidden p-[1px] ${tier.popular ? 'bg-gradient-to-b from-purple-500 to-pink-500 shadow-[0_0_40px_rgba(168,85,247,0.2)]' : 'bg-white/10'}`}
            >
              <div className="bg-[#0c0c1d] rounded-[23px] p-8 h-full relative overflow-hidden flex flex-col">
                
                {/* --- IMAGE DENGAN DOUBLE FADE (TO LEFT & TO BOTTOM) --- */}
                <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden">
                <img 
                    src={tier.img} 
                    alt=""
                    className="absolute -right-8 -top-4 w-4/5 h-[85%] object-cover opacity-45 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-60"
                    style={{
                    // Menggabungkan dua gradient: satu memudar ke kiri, satu memudar ke bawah
                    WebkitMaskImage: `
                        linear-gradient(to left, black 20%, transparent 100%), 
                        linear-gradient(to bottom, black 20%, transparent 100%)
                    `,
                    maskImage: `
                        linear-gradient(to left, black 20%, transparent 100%), 
                        linear-gradient(to bottom, black 20%, transparent 100%)
                    `,
                    // Memastikan kedua gradient bekerja bersamaan (berpotongan)
                    WebkitMaskComposite: 'source-in',
                    maskComposite: 'intersect'
                    }}
                />
                </div>
                
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2">
                     <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-[10px] font-bold px-4 py-1 rounded-b-xl text-white uppercase tracking-widest shadow-lg">
                        Most Popular
                     </span>
                  </div>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  <h3 className={`text-xl font-bold mb-1 tracking-tight ${tier.popular ? 'text-pink-400' : 'text-purple-400'}`}>
                    {tier.name}
                  </h3>
                  <p className="text-gray-400 text-xs mb-6 font-medium">{tier.desc}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-2xl font-bold text-white/50">$</span>
                    <span className="text-5xl font-black text-white">{tier.price}</span>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {tier.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-300 group/item">
                        <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                          <Check size={12} className="text-purple-400" />
                        </div>
                        <span className="group-hover:text-white transition-colors">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[10px] text-gray-500 italic mt-6 border-t border-white/5 pt-4">
                    ★ Prices may vary depending on character complexity.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;