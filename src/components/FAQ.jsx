import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqs } from '../data/faqData';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-white border-t-2 border-black">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[#5b5b5b] font-black text-3xl md:text-4xl mb-4">
            Frequently Asked Questions <span className="text-[#7298c7] ml-1">✦</span>
          </h2>
          <div className="w-24 h-1 bg-black mx-auto" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = activeIndex === i;
            
            return (
              <div
                key={i}
                className={`rounded-2xl border-2 border-black overflow-hidden transition-all duration-300 ${
                  isOpen 
                  ? 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                  : 'bg-white hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                <button
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl border border-black ${isOpen ? 'bg-[#7298c7] text-white' : 'bg-gray-100 text-[#5b5b5b]'}`}>
                      <HelpCircle size={18} />
                    </div>
                    <span className="text-sm md:text-base font-black text-black">
                      {faq.question}
                    </span>
                  </div>
                  
                  <div className={`p-1.5 border border-black rounded-lg ${isOpen ? 'bg-[#e6fa70]' : 'bg-white'}`}>
                    {isOpen ? <Minus size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 ml-14">
                        <div className="w-full h-[1px] bg-gray-200 mb-4" />
                        <p className="text-[#5b5b5b] text-sm font-bold leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[#5b5b5b] text-xs mt-12 italic font-bold">
          Masih memiliki pertanyaan? Hubungi langsung via sosial media!
        </p>
      </div>
    </section>
  );
};

export default FAQ;