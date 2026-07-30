import { motion } from 'motion/react';

export default function FamilyTable() {
  return (
    <section className="bg-wine text-white py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Collage */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:h-[600px]">
            <motion.img 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=800&auto=format&fit=crop"
              alt="Shared table"
              className="absolute top-0 right-0 w-[70%] aspect-square object-cover border-4 border-wine shadow-2xl z-20"
            />
            <motion.img 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop"
              alt="Restaurant atmosphere"
              className="absolute bottom-0 left-0 w-[60%] aspect-[4/5] object-cover border-4 border-wine shadow-xl z-10"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute top-1/4 left-[10%] w-24 h-24 bg-sunflower rounded-full mix-blend-multiply opacity-80 blur-xl z-0"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col z-30 relative">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-[10vw] md:text-7xl leading-[0.85] tracking-tighter mb-8"
            >
              COOKED LIKE HOME.<br/>
              <span className="text-tomato">SHARED LIKE FAMILY.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl font-medium leading-relaxed max-w-md text-white/90"
            >
              Skalite is a small family-run restaurant built around the food we grew up with. Our dishes are prepared fresh, served generously and made to bring people together.
            </motion.p>
          </div>

        </div>
      </div>
    </section>
  );
}
