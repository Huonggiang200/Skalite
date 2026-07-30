import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export default function VisitSkalite() {
  return (
    <section id="visit" className="bg-charcoal text-white py-24 md:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Address and Contact */}
        <div className="flex flex-col">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-[12vw] md:text-8xl leading-[0.85] tracking-tighter text-cobalt mb-12"
          >
            VISIT
          </motion.h2>

          <div className="flex flex-col gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <MapPin className="text-sunflower shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2 tracking-wide">LOCATION</h3>
                <p className="text-white/70 leading-relaxed text-lg">
                  Skalite<br/>
                  3 Aylsham Crescent<br/>
                  Norwich NR3 2RZ<br/>
                  United Kingdom
                </p>
                <a href="#" className="inline-block mt-4 text-sunflower font-bold border-b border-sunflower/30 hover:border-sunflower transition-colors">
                  Get Directions
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <Phone className="text-sunflower shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2 tracking-wide">CONTACT</h3>
                <a href="tel:07729276454" className="text-white/70 leading-relaxed text-lg hover:text-white transition-colors">
                  07729 276454
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-6 pt-4"
            >
              <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-cobalt transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-cobalt transition-colors">
                <Facebook size={20} />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Hours */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-8 md:p-12 lg:mt-12"
          >
            <h3 className="font-serif text-3xl mb-8 border-b border-white/10 pb-6">OPENING HOURS</h3>
            
            <ul className="flex flex-col gap-4 text-lg">
              <li className="flex justify-between items-center">
                <span className="text-white/70">Monday</span>
                <span className="font-medium">Closed</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-white/70">Tuesday</span>
                <span className="font-medium">16:00 – 22:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-white/70">Wednesday</span>
                <span className="font-medium">16:00 – 22:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-white/70">Thursday</span>
                <span className="font-medium">16:00 – 22:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-white/70">Friday</span>
                <span className="font-medium">16:00 – 23:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-white/70">Saturday</span>
                <span className="font-medium">12:00 – 23:00</span>
              </li>
              <li className="flex justify-between items-center text-tomato font-bold">
                <span>Sunday</span>
                <span>12:00 – 21:00</span>
              </li>
            </ul>
            <p className="text-white/50 text-sm mt-8 italic">
              *Hours are subject to change. Please call ahead for bank holidays.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
