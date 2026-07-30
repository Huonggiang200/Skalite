import { motion } from 'motion/react';

export default function PieceOfBulgaria() {
  return (
    <section id="story" className="bg-charcoal text-white py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col z-10 relative">
            <motion.div
              initial={{ opacity: 0, rotate: -2, y: 30 }}
              whileInView={{ opacity: 1, rotate: 2, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="bg-cobalt p-8 md:p-12 shadow-2xl transform rotate-2 max-w-lg z-20"
            >
              <h2 className="font-serif text-3xl md:text-5xl italic mb-6">
                "Home cooking doesn't need translation."
              </h2>
              <p className="text-sm md:text-base leading-relaxed mb-6 opacity-90 font-light">
                Skalite brings the flavours of a Bulgarian family kitchen to Norwich — comforting recipes, freshly prepared food and tables made for sharing.
              </p>
              <p className="text-xs font-mono uppercase tracking-widest text-sunflower">Handmade Fresh Daily</p>
            </motion.div>
          </div>

          {/* Image and Annotation */}
          <div className="w-full lg:w-1/2 relative mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 lg:-ml-24"
            >
              <img 
                src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop" 
                alt="Cooking fresh food in kitchen" 
                className="w-full max-w-lg aspect-[4/5] object-cover shadow-2xl border-4 border-charcoal"
              />
            </motion.div>

            {/* Decorative background shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-white/5 -rotate-12 z-0 hidden md:block"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
