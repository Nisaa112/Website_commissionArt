import { motion } from 'framer-motion';
import { FileText, ShieldAlert, BadgeCheck } from 'lucide-react';

const TermsOfService = () => {
  return (
    <section id="tos" className="py-24 bg-white border-t-2 border-black">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#7298c7] border-2 border-black text-white text-xs font-black uppercase tracking-wider mb-4 rounded-lg shadow-[2px_2px_0px_0px_#000]">
            Syarat & Ketentuan
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-[#5b5b5b]">
            Terms of Service
          </h2>
        </div>

        {/* ToS Box retro sheet */}
        <div className="border-4 border-black bg-white rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          {/* Efek Garis Buku Binder */}
          <div className="absolute top-0 bottom-0 left-8 w-[2px] bg-[#7298c7] opacity-40 pointer-events-none" />
          
          <div className="space-y-8 pl-6 relative z-10">
            
            {/* Payment Section */}
            <div>
              <h3 className="text-lg font-black text-black flex items-center gap-2 mb-3 bg-[#f3d98f] border-2 border-black px-3 py-1.5 rounded-lg w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <FileText size={18} /> 💳 Payment & Refund
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm font-bold text-[#5b5b5b]">
                <li>Metode Pembayaran melalui <strong>DANA / GoPay / Bank Transfer / PayPal</strong>.</li>
                <li>Pembayaran penuh dilakukan setelah sketsa disetujui (atau opsi DP 50% di awal).</li>
                <li><strong>No Refunds</strong> (tidak ada pengembalian dana) setelah saya mulai mengerjakan komisi Anda.</li>
              </ul>
            </div>

            {/* Revisions Section */}
            <div>
              <h3 className="text-lg font-black text-black flex items-center gap-2 mb-3 bg-[#e6fa70] border-2 border-black px-3 py-1.5 rounded-lg w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                ✏️ Revisions
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm font-bold text-[#5b5b5b]">
                <li>Revisi gratis sepuasnya hanya selama tahap sketsa awal.</li>
                <li>Perubahan besar (<strong>major changes</strong>) setelah sketsa disetujui akan dikenakan biaya tambahan.</li>
                <li>Tidak menerima perubahan pose atau karakter setelah proses pewarnaan (<strong>rendering</strong>) dimulai.</li>
              </ul>
            </div>

            {/* Turnaround Time Section */}
            <div>
              <h3 className="text-lg font-black text-black flex items-center gap-2 mb-3 bg-[#f3d98f] border-2 border-black px-3 py-1.5 rounded-lg w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                ⏳ Turnaround Time & Files
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm font-bold text-[#5b5b5b]">
                <li>Estimasi waktu pengerjaan: <strong>3–14 hari kerja</strong> (tergantung tingkat kerumitan).</li>
                <li>Keterlambatan mungkin terjadi karena hal mendesak. Saya akan mengabari Anda jika ada kendala.</li>
                <li>File akhir dikirim dalam resolusi tinggi format <strong>PNG / JPG</strong>.</li>
                <li>File sumber mentah (<strong>PSD</strong>) tidak termasuk kecuali dibeli secara terpisah.</li>
              </ul>
            </div>

            {/* Usage Rights */}
            <div>
              <h3 className="text-lg font-black text-black flex items-center gap-2 mb-3 bg-[#7298c7] text-white border-2 border-black px-3 py-1.5 rounded-lg w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                📢 Usage & Prohibited Actions
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm font-bold text-[#5b5b5b]">
                <li>Hanya untuk penggunaan pribadi (<strong>personal use</strong>), kecuali jika Anda membeli hak komersial.</li>
                <li>Harap sertakan kredit nama kreator saat membagikan ulang karya seni tersebut.</li>
                <li><strong>Dilarang keras</strong> menggunakan karya seni saya untuk pelatihan kecerdasan buatan (<strong>AI training/AI datasets</strong>).</li>
                <li>Dilarang mencetak atau menjual karya seni saya sebagai aset NFT.</li>
                <li>Dilarang mengedit atau menghapus tanda air (<strong>watermark</strong>) saya tanpa izin tertulis.</li>
              </ul>
            </div>

            {/* Cancellation */}
            <div>
              <h3 className="text-lg font-black text-black flex items-center gap-2 mb-3 bg-red-100 border-2 border-black px-3 py-1.5 rounded-lg w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <ShieldAlert size={18} className="text-red-600" /> ❌ Pembatalan
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm font-bold text-[#5b5b5b]">
                <li>Kreator berhak menolak permintaan komisi apa pun secara sepihak.</li>
                <li>Jika pembatalan dilakukan oleh saya sebelum pengerjaan dimulai, dana akan dikembalikan penuh.</li>
              </ul>
            </div>

          </div>

          {/* Bottom Agreement badge */}
          <div className="mt-12 pt-6 border-t-2 border-dashed border-black text-center pl-6">
            <p className="inline-flex items-center gap-2 text-xs font-black text-black bg-[#e6fa70] border-2 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <BadgeCheck size={16} /> Dengan memesan komisi, berarti Anda menyetujui semua aturan di atas.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TermsOfService;