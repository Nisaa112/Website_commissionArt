import { motion } from 'framer-motion';
import { Mail, Send, ExternalLink } from 'lucide-react';

// Ikon Brand menggunakan Path asli dari Simple Icons (Instagram, X, TikTok)
const SocialIcon = ({ path, color }) => (
  <svg 
    role="img" 
    viewBox="0 0 24 24" 
    className="w-5 h-5 transition-colors duration-300"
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
      // Path asli Instagram dari Simple Icons
      path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.132 5.775.072 7.053.012 8.333 0 8.74 0 12s.012 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.012 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.012-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.58.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.27.07 1.646.07 4.85s-.015 3.58-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.27.057-1.649.07-4.849.07s-3.58-.015-4.85-.074c-1.17-.061-1.805-.256-2.227-.421-.562-.224-.96-.479-1.382-.899-.419-.419-.679-.824-.896-1.38-.164-.42-.36-1.065-.413-2.235-.057-1.27-.07-1.649-.07-4.849s.015-3.58.074-4.85c.061-1.17.256-1.805.421-2.227.224-.562.479-.96.899-1.382.419-.419.824-.679 1.38-.896.42-.164 1.065-.36 2.235-.413 1.27-.057 1.649-.07 4.849-.07zM12 5.837a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4.01 4.01 0 1 1 0-8.02 4.01 4.01 0 0 1 0 8.02zm7.846-10.405a1.441 1.441 0 1 1-2.882 0 1.441 1.441 0 0 1 2.882 0z',
      link: 'https://www.instagram.com/mochi_niiuuu?igsh=dzM1emZreGhuc29j', 
      color: 'hover:text-pink-500',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'Twitter / X', 
      path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z',
      link: 'https://x.com/mochi_niiuuu', 
      color: 'hover:text-blue-400',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'TikTok', 
      path: 'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01V14c0 3.12-1.34 6.06-3.75 8.04-2.4 1.98-5.74 2.65-8.68 1.74-2.94-.9-5.32-3.23-6.27-6.17-.95-2.94-.42-6.23 1.43-8.72 1.84-2.48 4.79-3.9 7.83-3.82V9.12c-1.63-.04-3.26.6-4.32 1.84-1.06 1.24-1.44 2.92-1.02 4.51.42 1.59 1.71 2.89 3.3 3.32 1.59.43 3.28.05 4.52-1.02 1.24-1.07 1.9-2.73 1.87-4.36V.02z',
      link: 'https://www.tiktok.com/@mochi_niiuuu?_r=1&_t=ZS-96DV2b9cX7U', 
      color: 'hover:text-cyan-400',
      id: '@mochi_niiuuu'
    },
    { 
      name: 'Email Me', 
      path: 'M1.5 3.5c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1h21c.55 0 1-.45 1-1v-15c0-.55-.45-1-1-1h-21zm1 2h19v1.27l-9.5 5.7-9.5-5.7V5.5zm0 3.44l8.65 5.19c.53.32 1.17.32 1.7 0l8.65-5.19v10.56h-19V8.94z', // Simple path for mail
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=mochiniiuuu00@gmail.com', 
      color: 'hover:text-purple-400',
      id: 'mochiniiuuu00@gmail.com'
    },
  ];

  return (
    <section id="contact" className="py-32 bg-[#05050a] relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* SISI KIRI: TEXT & SOCIAL CARDS */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(168,85,247,0.1)]">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Available for Commissions
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-[1.1]">
              Ready to Bring Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 font-sans font-black italic">
                Character to Life?
              </span>
            </h2>

            <p className="text-gray-500 text-sm md:text-base mb-12 max-w-md leading-relaxed font-medium">
              Let's work together and create something magical! Reach out through my socials or use the form.
            </p>

            {/* Link Sosial Media (Redirect) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group p-5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between hover:bg-white/[0.07] hover:border-purple-500/40 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className={`text-gray-400 transition-colors duration-300 ${social.color}`}>
                      <SocialIcon path={social.path} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">{social.name}</p>
                      <p className="text-xs text-white font-medium">{social.id}</p>
                    </div>
                  </div>
                  <ExternalLink size={14} className="text-gray-800 group-hover:text-purple-500 transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* SISI KANAN: FORM KONTAK PREMIUM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Dekorasi Cahaya di belakang form */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-[3rem] blur-2xl opacity-40 pointer-events-none" />
            
            <div className="relative p-8 md:p-12 rounded-[2.5rem] bg-[#0c0c1d]/90 border border-white/10 backdrop-blur-2xl shadow-2xl">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Your Name</label>
                  <input type="text" placeholder="Name" className="w-full px-6 py-4 bg-white/[0.03] border border-white/5 rounded-2xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
                  <input type="email" placeholder="Email" className="w-full px-6 py-4 bg-white/[0.03] border border-white/5 rounded-2xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Message</label>
                  <textarea rows="4" placeholder="Detail..." className="w-full px-6 py-4 bg-white/[0.03] border border-white/5 rounded-2xl text-white text-sm focus:outline-none focus:border-purple-500/50 resize-none transition-all" />
                </div>
                <button type="button" className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black text-xs rounded-2xl flex items-center justify-center gap-3 uppercase tracking-[0.2em] shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 active:scale-[0.98] transition-all">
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