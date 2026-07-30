import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-white pt-24 overflow-hidden relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-24">
        
        <div className="flex flex-col gap-4">
          <p className="text-xl font-medium tracking-wide">Bulgarian food, made in Norwich.</p>
          <div className="flex gap-6 mt-4">
            <a href="#" className="text-white/60 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Facebook</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy</a>
          </div>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-charcoal transition-colors group"
        >
          <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>

      {/* Oversized Wordmark */}
      <div className="w-full select-none overflow-hidden flex justify-center -mb-[2%]">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 1 }}
          className="font-serif text-[18vw] leading-none text-white/5 tracking-tighter"
        >
          SKALITE
        </motion.h1>
      </div>
    </footer>
  );
}
