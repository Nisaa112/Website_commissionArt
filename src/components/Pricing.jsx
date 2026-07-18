import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: 'BUST UP',
      price: '15rb - 45rb',
      desc: 'Bust-up / dada ke atas',
      color: 'bg-[#7298c7]',
      textColor: 'text-white',
      options: [
        { label: 'Sketch', val: '15rb' },
        { label: 'Colored', val: '30rb' },
        { label: 'Rendered', val: '45rb' }
      ],
      features: ['Dada ke atas (Bust Up)', 'Pilihan style: Sketch / Color / Render', 'Background simpel/transparan', 'File resolusi tinggi PNG/JPG'],
      img: '/assets/castorice.png'
    },
    {
      name: 'HALF BODY',
      price: '45rb - 85rb',
      popular: true,
      desc: 'Setengah badan / pinggul ke atas',
      color: 'bg-[#f3d98f]',
      textColor: 'text-black',
      options: [
        { label: 'Sketch', val: '45rb' },
        { label: 'Colored', val: '65rb' },
        { label: 'Rendered', val: '85rb' }
      ],
      features: ['Setengah badan (Half Body)', 'Pilihan style lengkap', 'Detail pakaian medium', 'Revisi gratis tahap sketsa'],
      img: '/assets/evernight.png'
    },
    {
      name: 'FULL BODY',
      price: '130rb - 170rb',
      desc: 'Seluruh badan ujung kepala ke kaki',
      color: 'bg-[#e6fa70]',
      textColor: 'text-black',
      options: [
        { label: 'Sketch', val: '130rb' },
        { label: 'Colored', val: '150rb' },
        { label: 'Rendered', val: '170rb' }
      ],
      features: ['Seluruh badan (Full Body)', 'Detail pakaian maksimal', 'Pose dinamis', 'Cocok untuk desain karakter/V-Tuber'],
      img: '/assets/hyacine.png'
    },
    {
      name: 'CHIBI',
      price: '50rb',
      desc: 'Karakter mini & imut',
      color: 'bg-[#7298c7]',
      textColor: 'text-white',
      options: [
        { label: 'Full Rendered', val: '50rb' }
      ],
      features: ['Proporsi Chibi yang imut', 'Sudah termasuk pewarnaan penuh', 'Desain simpel namun ekspresif', 'Pengerjaan cepat'],
      img: '/assets/castorice2.png'
    }
  ];

  const addons = [
    { name: 'Extra Character', price: '+50% s/d 100% dari harga dasar' },
    { name: 'Simple Background', price: 'Gratis s/d +15rb' },
    { name: 'Detailed Background', price: '+30rb s/d +70rb' },
    { name: 'Commercial Use', price: '+50% dari total harga' },
    { name: 'Rush Order', price: '+30% s/d 50% (sesuai deadline)' },
  ];

  return (
    <section id="pricing" className="py-24 bg-white border-t-2 border-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-[#5b5b5b] font-black text-3xl mb-16 flex items-center justify-center gap-3">
          <span className="text-[#e6fa70] text-2xl">✦✦</span> Commission Pricing <span className="text-[#7298c7] text-2xl">✦✦</span>
        </h2>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col"
            >
              {/* Header block with accent color */}
              <div className={`p-4 border-b-2 border-black ${tier.color} ${tier.textColor}`}>
                <h3 className="text-lg font-black tracking-tight">{tier.name}</h3>
                <p className="text-xs font-bold opacity-90">{tier.desc}</p>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  {/* Detailed pricing sublist */}
                  <div className="bg-gray-50 border border-black rounded-lg p-3 mb-6 space-y-1">
                    {tier.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex justify-between text-xs font-bold text-[#5b5b5b]">
                        <span>{opt.label}:</span>
                        <span className="text-black bg-[#e6fa70] px-1.5 py-0.5 border border-black rounded">{opt.val}</span>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-bold text-[#5b5b5b]">
                        <div className="mt-0.5 w-4 h-4 rounded-full bg-black flex items-center justify-center flex-shrink-0 text-[#e6fa70]">
                          <Check size={10} strokeWidth={4} />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-dashed border-gray-300">
                  <div className="text-center font-black text-[#5b5b5b] bg-gray-50 border-2 border-black py-2 rounded-lg text-sm">
                    Mulai {tier.options[0].val}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Sub-section */}
        <div className="max-w-3xl mx-auto border-2 border-black bg-white rounded-2xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="inline-block px-4 py-1.5 bg-[#e6fa70] border-2 border-black rounded-lg text-xs font-black mb-6 rotate-[-1deg]">
            ADD-ONS & EXTRA CHARGES
          </div>
          <h3 className="text-2xl font-black text-black mb-6">Tambahan Layanan</h3>
          <div className="space-y-4">
            {addons.map((add, index) => (
              <div 
                key={index} 
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-2 border-black rounded-xl bg-white hover:bg-gray-50 transition-colors shadow-[2px_2px_0px_0px_#000]"
              >
                <span className="font-black text-sm text-[#5b5b5b] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#7298c7] border border-black rounded-sm" />
                  {add.name}
                </span>
                <span className="text-xs text-[#5b5b5b] font-black bg-[#f3d98f] border border-black px-3 py-1 rounded-md self-start sm:self-center">
                  {add.price}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;