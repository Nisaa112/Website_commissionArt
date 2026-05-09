import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqs } from '../data/faqData'; // Menggunakan data yang kamu berikan

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-[#05050a] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white font-serif text-3xl md:text-4xl mb-4"
          >
            Frequently Asked Questions <span className="text-purple-500 font-sans ml-2">✦</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = activeIndex === i;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`group rounded-2xl border transition-all duration-500 overflow-hidden ${
                  isOpen 
                  ? 'bg-white/[0.04] border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.1)]' 
                  : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                  className="w-full px-6 py-6 flex items-center justify-between text-left transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg transition-colors duration-500 ${isOpen ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-500'}`}>
                      <HelpCircle size={18} />
                    </div>
                    <span className={`text-sm md:text-base font-medium transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {faq.question}
                    </span>
                  </div>
                  
                  <div className={`transition-transform duration-500 ${isOpen ? 'rotate-180 text-purple-500' : 'text-gray-600'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 ml-12">
                        <div className="w-full h-[1px] bg-white/5 mb-4" />
                        <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Footer info (opsional) */}
        <p className="text-center text-gray-600 text-xs mt-12 italic">
          Still have questions? Feel free to contact me via socials!
        </p>
      </div>
    </section>
  );
};

export default FAQ;