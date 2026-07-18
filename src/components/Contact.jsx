import { motion } from 'framer-motion';
import { Send, ExternalLink } from 'lucide-react';

const SocialIcon = ({ path }) => (
  <svg 
    role="img" 
    viewBox="0 0 24 24" 
    className="w-5 h-5"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={path} />
  </svg>
);

const Contact = () => {
  const socials = [
    { 
      name: 'Instagram', 
      path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.132 5.775.072 7.053.012 8.333 0 8.74 0 12s.012 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.012 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.012-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.58.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.27.07 1.646.07 4.85s-.015 3.58-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.27.057-1.649.07-4.849.07s-3.58-.015-4.85-.074c-1.17-.061-1.805-.256-2.227-.421-.562-.224-.96-.479-1.382-.899-.419-.419-.679-.824-.896-1.38-.164-.42-.36-1.065-.413-2.235-.057-1.27-.07-1.649-.07-4.849s.015-3.58.074-4.85c.061-1.17.256-1.805.421-2.227.224-.562.479-.96.899-1.382.419-.419.824-.679 1.38-.896.42-.164 1.065-.36 2.235-.413 1.27-.057 1.649-.07 4.849-.07zM12 5.837a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4.01 4.01 0 1 1 0-8.02 4.01 4.01 0 0 1 0 8.02zm7.846-10.405a1.441 1.441 0 1 1-2.882 0 1.441 1.441 0 0 1 2.882 0z',
      link: 'https://www.instagram.com/mochi_niiuuu?igsh=dzM1emZreGhuc29j', 
      color: 'bg-[#f3d98f] hover:bg-[#e6fa70]',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'Twitter / X', 
      path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z',
      link: 'https://x.com/mochi_niiuuu', 
      color: 'bg-[#7298c7] text-white hover:bg-[#e6fa70] hover:text-black',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'TikTok', 
      path: 'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01V14c0 3.12-1.34 6.06-3.75 8.04-2.4 1.98-5.74 2.65-8.68 1.74-2.94-.9-5.32-3.23-6.27-6.17-.95-2.94-.42-6.23 1.43-8.72 1.84-2.48 4.79-3.9 7.83-3.82V9.12c-1.63-.04-3.26.6-4.32 1.84-1.06 1.24-1.44 2.92-1.02 4.51.42 1.59 1.71 2.89 3.3 3.32 1.59.43 3.28.05 4.52-1.02 1.24-1.07 1.9-2.73 1.87-4.36V.02z',
      link: 'https://www.tiktok.com/@mochi_niiuuu?_r=1&_t=ZS-96DV2b9cX7U', 
      color: 'bg-[#e6fa70] hover:bg-[#f3d98f]',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'Email Me', 
      path: 'M1.5 3.5c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1h21c.55 0 1-.45 1-1v-15c0-.55-.45-1-1-1h-21zm1 2h19v1.27l-9.5 5.7-9.5-5.7V5.5zm0 3.44l8.65 5.19c.53.32 1.17.32 1.7 0l8.65-5.19v10.56h-19V8.94z',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=mochiniiuuu00@gmail.com', 
      color: 'bg-[#7298c7] text-white hover:bg-[#f3d98f] hover:text-black',
      id: 'mochiniiuuu00@gmail.com'
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white border-t-2 border-black relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* SISI KIRI: TEXT & SOCIAL CARDS */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#e6fa70] border-2 border-black text-black text-xs font-black uppercase tracking-wider mb-8 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              Available for Commissions
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-[#5b5b5b] mb-8 leading-tight">
              Ready to Bring Your <br />
              <span className="inline-block px-3 py-1 bg-[#7298c7] border-2 border-black text-white shadow-[4px_4px_0px_0px_#000] -rotate-1 font-sans italic">
                Character to Life?
              </span>
            </h2>

            <p className="text-[#5b5b5b] text-sm md:text-base mb-12 max-w-md leading-relaxed font-bold">
              Mari bekerja sama mewujudkan karya seni yang imut dan ekspresif. Hubungi saya di kontak sosial media berikut atau isi formulir di samping.
            </p>

            {/* Link Sosial Media (Redirect) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="group p-4 rounded-xl bg-white border-2 border-black flex items-center justify-between hover:bg-gray-50 transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg border-2 border-black transition-colors duration-300 ${social.color}`}>
                      <SocialIcon path={social.path} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">{social.name}</p>
                      <p className="text-xs text-black font-black break-all">{social.id}</p>
                    </div>
                  </div>
                  <ExternalLink size={14} className="text-black group-hover:text-[#7298c7] transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* SISI KANAN: FORM KONTAK */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative p-8 md:p-10 rounded-3xl bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-black uppercase tracking-wider ml-1">Your Name</label>
                  <input type="text" placeholder="Name" className="w-full px-5 py-4 bg-white border-2 border-black rounded-xl text-black text-sm focus:outline-none focus:bg-gray-50 transition-all font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-black uppercase tracking-wider ml-1">Email</label>
                  <input type="email" placeholder="Email" className="w-full px-5 py-4 bg-white border-2 border-black rounded-xl text-black text-sm focus:outline-none focus:bg-gray-50 transition-all font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-black uppercase tracking-wider ml-1">Message</label>
                  <textarea rows="4" placeholder="Detail ide atau komisi..." className="w-full px-5 py-4 bg-white border-2 border-black rounded-xl text-black text-sm focus:outline-none focus:bg-gray-50 resize-none transition-all font-bold" />
                </div>
                <button type="button" className="w-full py-4 bg-[#f3d98f] hover:bg-[#e6fa70] border-2 border-black text-black font-black text-xs rounded-xl flex items-center justify-center gap-3 uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:scale-[0.98] transition-all">
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;