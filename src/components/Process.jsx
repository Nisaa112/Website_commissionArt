import { motion } from 'framer-motion';
import { MessageSquare, Pencil, Paintbrush, Mail } from 'lucide-react';

const Process = () => {
  const steps = [
    { id: '01', title: 'Discussion', icon: <MessageSquare size={24} />, desc: 'We discuss your idea, details, and references.' },
    { id: '02', title: 'Sketch', icon: <Pencil size={24} />, desc: 'I will send the sketch for your approval.' },
    { id: '03', title: 'Rendering', icon: <Paintbrush size={24} />, desc: 'I will complete the artwork with full details.' },
    { id: '04', title: 'Delivery', icon: <Mail size={24} />, desc: 'You will receive the final high quality artwork!' },
  ];

  // Variasi animasi untuk stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="process" className="py-32 bg-[#05050a] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white font-serif text-4xl mb-4 tracking-tight"
          >
            How It Works <span className="text-purple-500 font-sans ml-2 text-2xl">✦✦</span>
          </motion.h2>
          <p className="text-gray-500 text-sm tracking-[0.2em] uppercase">The Creative Journey</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 relative"
        >
          {steps.map((step, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="relative mb-8">
                {/* Outer Glow (Visible on Hover) */}
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                
                {/* Step ID Badge */}
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-[10px] font-black text-white z-20 shadow-lg border border-white/20">
                  {step.id}
                </div>

                {/* Glassmorphism Circle */}
                <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 backdrop-blur-md flex items-center justify-center relative z-10 transition-all duration-500 group-hover:border-purple-500/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] group-hover:-rotate-6">
                  <div className="text-purple-400 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                    {step.icon}
                  </div>
                </div>

                {/* Connecting Line (Desktop) */}
                {i !== 3 && (
                  <div className="hidden lg:block absolute top-1/2 left-[120%] w-full h-[1px] bg-gradient-to-r from-purple-500/50 via-purple-500/10 to-transparent -z-0">
                    <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-purple-500/20" />
                  </div>
                )}
              </div>

              {/* Content */}
              <h3 className="text-white font-bold text-lg mb-3 tracking-wide group-hover:text-purple-400 transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] font-medium">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;