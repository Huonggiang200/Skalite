import { motion } from 'motion/react';

export default function HiddenGarden() {
  return (
    <section id="garden" className="bg-sunflower text-charcoal py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-[12vw] md:text-8xl leading-[0.85] tracking-tighter mb-8 max-w-4xl"
        >
          THERE’S MORE OUT BACK.
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-5xl aspect-video relative my-12 overflow-hidden bg-charcoal"
        >
          <img 
            src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=2000&auto=format&fit=crop"
            alt="Sunny hidden garden dining area"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Step through the restaurant and discover our hidden garden — a relaxed place for sunny lunches, evening meals and small celebrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a href="#visit" className="inline-block px-8 py-4 bg-charcoal text-sunflower text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-charcoal transition-colors">
            ASK ABOUT CELEBRATIONS
          </a>
        </motion.div>

      </div>
    </section>
  );
}
