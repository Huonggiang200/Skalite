import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full h-[95vh] min-h-[700px] bg-charcoal overflow-hidden flex flex-col justify-end">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop"
          alt="Bulgarian family table feast"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-wine/80 to-charcoal/60" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-32 flex flex-col lg:flex-row items-end justify-between gap-12">
        
        {/* Left Edge Text (Desktop only) */}
        <div className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-180" style={{ writingMode: 'vertical-rl' }}>
          <p className="text-white/60 tracking-[0.3em] text-xs font-bold uppercase -ml-[7px] -mr-[15px]">
            Bulgarian Home Cooking • Norwich
          </p>
        </div>

        {/* Headlines and CTAs */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6 lg:pl-12 h-[350px] md:h-auto lg:h-[550px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif leading-[0.85] tracking-[-0.04em] text-white flex flex-col font-bold"
          >
            <span className="text-[13vw] md:text-[8rem] lg:text-[10rem] block">NORWICH,</span>
            <span className="text-[10vw] md:text-[6.5rem] lg:text-[8rem] block pl-8 md:pl-24 text-white/80">MEET</span>
            <span className="text-[13vw] md:text-[8rem] lg:text-[10rem] block text-sunflower">BULGARIA.</span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/90 text-lg leading-relaxed font-light mt-4 lg:ml-24 max-w-md"
          >
            Freshly cooked Bulgarian favourites, generous plates and the kind of welcome that makes you stay longer.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-6 lg:ml-24"
          >
            <a href="#book" className="px-8 py-4 bg-cobalt text-white text-sm font-bold uppercase tracking-widest text-center hover:bg-white hover:text-cobalt transition-colors">
              BOOK A TABLE
            </a>
            <a href="#food" className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/40 text-white text-sm font-bold uppercase tracking-widest text-center hover:bg-white hover:text-charcoal transition-colors">
              EXPLORE MENU
            </a>
          </motion.div>
        </div>

        {/* Right Side Elements */}
        <div className="w-full lg:w-1/3 flex flex-row lg:flex-col justify-between items-end gap-12 self-stretch lg:self-end">
          
          {/* Rotating Seal */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 border-2 border-dashed border-sunflower rounded-full flex items-center justify-center relative flex-shrink-0 lg:absolute lg:top-32 lg:right-12"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full fill-sunflower font-bold">
              <path id="curve" d="M 50 50 m -40 0 a 40 40 0 1 1 80 0 a 40 40 0 1 1 -80 0" fill="transparent" />
              <text fontSize="9.5" letterSpacing="1.5" className="uppercase">
                <textPath href="#curve" startOffset="0%">
                  FAMILY RUN • FRESHLY COOKED • MADE TO SHARE •
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Location Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-coolwhite text-charcoal p-6 w-[280px] shadow-xl hidden md:block"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-tighter mb-1">Find Us</p>
                <p className="text-sm font-medium">3 Aylsham Crescent,<br/>Norwich NR3 2RZ</p>
              </div>
              <div className="w-8 h-8 bg-wine text-white flex items-center justify-center">
                <ArrowDownRight size={20} />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-black/10 text-[11px] italic opacity-70">
              Hidden garden at the back
            </div>
          </motion.div>
        </div>
      </div>

      {/* Moving Food Ticker */}
      <div className="absolute bottom-0 left-0 w-full bg-charcoal py-4 overflow-hidden whitespace-nowrap flex z-20 border-t border-white/10">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex font-bold text-white tracking-widest text-sm uppercase"
        >
          <div className="flex items-center gap-12 px-6">
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> SHOPSKA SALAD</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> KEBAPCHE</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> KYUFTE</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> PARLENKA</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> GRILLED SPECIALITIES</span>
            <span className="flex items-center opacity-40"><span className="text-tomato mr-3">✦</span> BULGARIAN HOME COOKING</span>
          </div>
          <div className="flex items-center gap-12 px-6">
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> SHOPSKA SALAD</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> KEBAPCHE</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> KYUFTE</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> PARLENKA</span>
            <span className="flex items-center"><span className="text-tomato mr-3">✦</span> GRILLED SPECIALITIES</span>
            <span className="flex items-center opacity-40"><span className="text-tomato mr-3">✦</span> BULGARIAN HOME COOKING</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
