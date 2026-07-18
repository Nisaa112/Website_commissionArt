import { motion } from 'framer-motion';
import { MessageSquare, Image, CheckCircle, CreditCard, Pencil, HelpCircle, Gift } from 'lucide-react';

const Process = () => {
  const steps = [
    { id: '01', title: 'Contact me', icon: <MessageSquare size={20} />, desc: 'Hubungi saya melalui kontak yang tersedia.', bg: 'bg-[#7298c7]', text: 'text-white' },
    { id: '02', title: 'Send references', icon: <Image size={20} />, desc: 'Kirimkan referensi visual karakter Anda.', bg: 'bg-[#f3d98f]', text: 'text-black' },
    { id: '03', title: 'Confirm price', icon: <CheckCircle size={20} />, desc: 'Konfirmasi total harga dan kesepakatan.', bg: 'bg-[#e6fa70]', text: 'text-black' },
    { id: '04', title: 'Payment', icon: <CreditCard size={20} />, desc: 'Lakukan pembayaran penuh atau DP 50%.', bg: 'bg-[#7298c7]', text: 'text-white' },
    { id: '05', title: 'Sketch', icon: <Pencil size={20} />, desc: 'Pengerjaan sketsa kasar karakter untuk Anda tinjau.', bg: 'bg-[#f3d98f]', text: 'text-black' },
    { id: '06', title: 'Revisions', icon: <HelpCircle size={20} />, desc: 'Tahap perbaikan jika ada bagian yang kurang cocok.', bg: 'bg-[#e6fa70]', text: 'text-black' },
    { id: '07', title: 'Final artwork', icon: <Gift size={20} />, desc: 'Penyelesaian pewarnaan dan pengiriman file resolusi tinggi.', bg: 'bg-[#e6fa70]', text: 'text-black' },
  ];

  return (
    <section id="process" className="py-24 bg-white border-t-2 border-black overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-white bg-black inline-block px-4 py-2 border-2 border-black font-black text-3xl mb-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            How To Order <span className="text-[#e6fa70] ml-2">✦✦</span>
          </h2>
          <p className="text-[#5b5b5b] text-xs tracking-wider uppercase font-bold mt-2">Alur Proses Pengerjaan Komisi</p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group relative">
              
              {/* Badge Stiker */}
              <div className="relative mb-4">
                <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-black flex items-center justify-center text-[10px] font-black text-[#e6fa70] z-20 border border-white">
                  {step.id}
                </div>

                <div className={`w-16 h-16 rounded-2xl border-2 border-black flex items-center justify-center relative z-10 transition-all duration-300 group-hover:rotate-[-6deg] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${step.bg} ${step.text}`}>
                  {step.icon}
                </div>
              </div>

              {/* Detail Langkah */}
              <h3 className="text-black font-black text-sm mb-1 group-hover:text-[#7298c7] transition-colors leading-tight">
                {step.title}
              </h3>
              <p className="text-[#5b5b5b] text-[11px] leading-relaxed max-w-[130px] font-bold">
                {step.desc}
              </p>

              {/* Garis Penghubung (untuk tampilan Desktop) */}
              {i !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[65%] w-[80%] h-[2px] bg-black -z-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;