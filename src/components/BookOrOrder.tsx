import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function BookOrOrder() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Note: This is a visual demo. No real backend is connected yet.
  };

  return (
    <section id="book" className="relative min-h-screen flex flex-col lg:flex-row">
      {/* Background Split */}
      <div className="absolute inset-0 flex flex-col lg:flex-row pointer-events-none">
        <div className="h-1/2 lg:h-full lg:w-1/2 bg-charcoal"></div>
        <div className="h-1/2 lg:h-full lg:w-1/2 bg-wine"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Side: Booking Form */}
        <div className="w-full lg:w-1/2 flex flex-col text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-[10vw] md:text-7xl leading-[0.85] tracking-tighter mb-4"
          >
            BOOK A TABLE
          </motion.h2>
          <p className="text-white/70 mb-10">Reserve your spot at Skalite. We'll confirm your table shortly.</p>

          {!isSubmitted ? (
            <motion.form 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit} 
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input required type="text" placeholder="Name" className="bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-sunflower transition-colors" />
                <input required type="tel" placeholder="Phone Number" className="bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-sunflower transition-colors" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <input required type="date" className="bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-sunflower transition-colors [color-scheme:dark]" />
                <select required className="bg-transparent border border-white/20 p-4 text-white focus:outline-none focus:border-sunflower transition-colors appearance-none">
                  <option value="" disabled selected hidden>Time</option>
                  <option value="12:00" className="bg-charcoal text-white">12:00 PM</option>
                  <option value="13:00" className="bg-charcoal text-white">1:00 PM</option>
                  <option value="18:00" className="bg-charcoal text-white">6:00 PM</option>
                  <option value="19:00" className="bg-charcoal text-white">7:00 PM</option>
                  <option value="20:00" className="bg-charcoal text-white">8:00 PM</option>
                </select>
                <select required className="bg-transparent border border-white/20 p-4 text-white focus:outline-none focus:border-sunflower transition-colors appearance-none">
                  <option value="" disabled selected hidden>Guests</option>
                  <option value="1" className="bg-charcoal text-white">1 Person</option>
                  <option value="2" className="bg-charcoal text-white">2 People</option>
                  <option value="3" className="bg-charcoal text-white">3 People</option>
                  <option value="4" className="bg-charcoal text-white">4 People</option>
                  <option value="5+" className="bg-charcoal text-white">5+ People</option>
                </select>
              </div>
              <textarea placeholder="Notes or dietary requirements" rows={3} className="bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-sunflower transition-colors resize-none"></textarea>
              
              <button type="submit" className="bg-sunflower text-charcoal text-sm font-bold uppercase tracking-widest py-5 mt-2 hover:bg-white transition-colors">
                REQUEST BOOKING
              </button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 border border-white/20 p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]"
            >
              <div className="w-16 h-16 rounded-full bg-sunflower text-charcoal flex items-center justify-center mb-6">
                <Check size={32} />
              </div>
              <h3 className="font-serif text-3xl mb-2">Request Sent</h3>
              <p className="text-white/80">Thank you! We will call or text you shortly to confirm your reservation.</p>
            </motion.div>
          )}
        </div>

        {/* Right Side: Delivery Options */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6 mt-12 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a href="#" className="block w-full bg-[#FF8000] hover:bg-[#E57300] transition-colors p-8 lg:p-12 text-white flex justify-between items-center group">
              <span className="font-serif text-4xl lg:text-5xl">JUST EAT</span>
              <span className="font-bold tracking-widest text-sm uppercase opacity-80 group-hover:opacity-100 transition-opacity">Order Now →</span>
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a href="#" className="block w-full bg-[#06C167] hover:bg-[#05A355] transition-colors p-8 lg:p-12 text-white flex justify-between items-center group">
              <span className="font-serif text-4xl lg:text-5xl">UBER EATS</span>
              <span className="font-bold tracking-widest text-sm uppercase opacity-80 group-hover:opacity-100 transition-opacity">Order Now →</span>
            </a>
          </motion.div>
          
          <div className="mt-8 text-white/70 text-sm">
            <p className="font-bold text-white mb-2 uppercase tracking-wide">Prefer to collect?</p>
            <p>Give us a call on 07729 276454 to place your collection order directly.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
