import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-charcoal text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-50 scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-transparent to-charcoal"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold font-serif italic text-xl md:text-2xl mb-4 tracking-wider">
              Welcome to Urban Spice
            </h2>
            <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 tracking-tighter leading-tight">
              ELEVATED <br /> <span className="text-gold">DINING</span> EXPERIENCE
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Discover a symphony of flavours where tradition meets innovation in every exquisite dish we serve.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/menu"
                className="bg-gold text-charcoal px-10 py-4 rounded-sm text-sm uppercase font-bold tracking-widest hover:bg-white transition-all duration-300 w-full sm:w-auto text-center"
              >
                View Menu
              </Link>
              <Link
                to="/contact"
                className="border border-white/30 px-10 py-4 rounded-sm text-sm uppercase font-bold tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300 w-full sm:w-auto text-center"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mb-4 text-gray-400">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-gold font-serif italic text-lg mb-2">Our Culinary Art</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Crafted with Passion</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              At Urban Spice, we believe that dining is more than just a meal; it's an experience that engages all your senses. Our chefs use only the finest locally-sourced ingredients to create dishes that are as beautiful as they are delicious.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'Hand-picked seasonal ingredients',
                'Innovative fusion techniques',
                'Exquisite wine pairings',
                'Unparalleled service standards'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-gray-300">
                  <Star className="text-gold mr-3 h-4 w-4" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="group flex items-center text-gold font-bold uppercase tracking-widest text-sm">
              Discover Our Story
              <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000"
                alt="Chef plating"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-gold p-8 hidden lg:block">
              <p className="text-charcoal font-serif text-3xl font-bold">15+</p>
              <p className="text-charcoal text-xs uppercase font-bold tracking-tighter">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Info Section */}
      <section className="bg-charcoal border-y border-gold/10 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-6">
              <MapPin className="text-gold h-6 w-6" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Location</h4>
            <p className="text-gray-400 text-sm">123 Urban Avenue, Cityville</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-6">
              <Clock className="text-gold h-6 w-6" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Opening Hours</h4>
            <p className="text-gray-400 text-sm">Daily: 17:00 - 23:00</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-6">
              <Star className="text-gold h-6 w-6" />
            </div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Reservation</h4>
            <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&q=80&w=2000"
            alt="CTA Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 text-white">Join Our Inner Circle</h2>
          <p className="text-gray-300 mb-10 max-w-xl mx-auto">
            Subscribe to our newsletter to receive exclusive offers, updates on seasonal menus, and invitations to special events.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-grow bg-white/5 border border-white/20 px-6 py-4 rounded-sm text-white focus:outline-none focus:border-gold transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-gold text-charcoal px-8 py-4 rounded-sm text-sm uppercase font-bold tracking-widest hover:bg-white transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
