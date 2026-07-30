import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Food', href: '#food' },
    { name: 'Our Story', href: '#story' },
    { name: 'Garden', href: '#garden' },
    { name: 'Visit', href: '#visit' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'px-4 py-4' : 'px-6 py-6 md:px-12 md:py-8'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            isScrolled
              ? 'bg-charcoal/95 backdrop-blur-md text-white rounded-full px-6 py-3 max-w-5xl shadow-2xl'
              : 'bg-transparent text-white max-w-7xl'
          }`}
        >
          <a href="#" className="font-serif text-3xl font-bold tracking-tighter uppercase">
            SKALITE
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-sunflower transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#book"
              className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                isScrolled
                  ? 'bg-sunflower text-charcoal hover:bg-white'
                  : 'bg-tomato text-white hover:bg-wine'
              }`}
            >
              Book a Table
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-wine text-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-serif text-2xl tracking-wide">SKALITE</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:text-sunflower transition-colors"
              >
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-8 text-4xl font-serif">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-sunflower transition-colors w-max"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-auto mb-8">
              <a
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full py-5 bg-sunflower text-charcoal text-center text-xl font-bold rounded-lg"
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
