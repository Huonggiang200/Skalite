import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import gjuvecheImg from '../assets/images/regenerated_image_1785387334598.jpg';

const dishes = [
  {
    name: "SHOPSKA SALAD",
    desc: "Chopped tomatoes, cucumbers, onions, and peppers buried under a mountain of fresh grated white cheese.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
    diet: "Vegetarian",
    color: "bg-tomato"
  },
  {
    name: "KYUFTE & KEBAPCHE",
    desc: "Our signature seasoned grilled meat patties and rolls. Juicy, smoky, and best enjoyed with fries and lyutenitsa.",
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
    diet: "Meat Lover",
    color: "bg-wine"
  },
  {
    name: "PARLENKA",
    desc: "Warm, freshly baked Bulgarian flatbread. Often served with garlic butter or stuffed with cheese.",
    img: "https://images.unsplash.com/photo-1604328471151-b52226907017?q=80&w=800&auto=format&fit=crop",
    diet: "Vegetarian",
    color: "bg-sunflower"
  },
  {
    name: "GJUVECHE",
    desc: "A rich, slow-baked traditional stew with meats, vegetables, and a cracked egg baked in a clay pot.",
    img: gjuvecheImg,
    diet: "Hearty",
    color: "bg-cobalt"
  }
];

export default function SignatureDishes() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section id="food" className="bg-coolwhite text-charcoal py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-[10vw] md:text-7xl max-w-4xl leading-[0.85] tracking-tighter"
        >
          START WITH SOMETHING DELICIOUS.
        </motion.h2>
      </div>

      {/* Interactive Horizontal Scroll Menu */}
      <div className="relative w-full">
        <div 
          ref={containerRef}
          className="flex gap-6 md:gap-12 px-6 md:px-12 pb-12 overflow-x-auto hide-scrollbar snap-x snap-mandatory"
        >
          {dishes.map((dish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`snap-center shrink-0 w-[85vw] md:w-[400px] flex flex-col group ${idx % 2 === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden mb-6 bg-charcoal">
                <img 
                  src={dish.img} 
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className={`absolute top-4 right-4 ${dish.color} text-white text-xs font-bold px-3 py-1 uppercase tracking-wide`}>
                  {dish.diet}
                </div>
              </div>
              <h3 className="font-serif text-3xl mb-3">{dish.name}</h3>
              <p className="text-charcoal/70 font-medium leading-relaxed">
                {dish.desc}
              </p>
            </motion.div>
          ))}
          
          {/* End spacing */}
          <div className="shrink-0 w-6 md:w-12"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 flex justify-end">
        <p className="font-serif text-xl md:text-2xl text-wine border-b border-wine pb-1 inline-block">
          Ask us about today’s home-cooked specials.
        </p>
      </div>
    </section>
  );
}
