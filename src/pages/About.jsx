import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-charcoal min-h-screen pt-32 pb-24">
      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold font-serif italic text-xl mb-4">Our Heritage</h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 uppercase leading-tight">A Journey of <span className="text-gold">Taste</span></h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Founded in 2010, Urban Spice began as a small family passion project in the heart of the city. Our mission was simple: to blend the diverse flavours of urban culture with the timeless traditions of authentic spice-craft.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Over the years, we have evolved into a destination for food enthusiasts who appreciate the finer details. From our carefully curated wine list to our locally-sourced produce, every element of Urban Spice is a testament to our commitment to excellence.
            </p>
            <div className="flex space-x-12">
              <div>
                <p className="text-gold text-4xl font-serif font-bold mb-1">120k+</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Guests Served</p>
              </div>
              <div>
                <p className="text-gold text-4xl font-serif font-bold mb-1">15</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Awards Won</p>
              </div>
              <div>
                <p className="text-gold text-4xl font-serif font-bold mb-1">4.9</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Average Rating</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?auto=format&fit=crop&q=80&w=1000"
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-48 h-48 border-2 border-gold -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* The Vision Section */}
      <section className="bg-charcoal/50 py-24 border-y border-gold/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold font-serif italic text-2xl mb-6">The Vision</h2>
            <blockquote className="text-2xl md:text-4xl font-serif text-white italic leading-snug mb-8">
              "We don't just cook; we create memories. Every plate is a canvas, and every ingredient is a story waiting to be told."
            </blockquote>
            <p className="text-gold font-bold uppercase tracking-widest text-sm">— Chef Julian Thorne, Founder</p>
          </motion.div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl font-serif font-bold mb-4 uppercase tracking-widest">The Culinary Team</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Elena Rodriguez', role: 'Executive Chef', image: 'https://images.unsplash.com/photo-1583394238182-6f71f218a67e?auto=format&fit=crop&q=80&w=600' },
            { name: 'Marcus Chen', role: 'Head Sommelier', image: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&q=80&w=600' },
            { name: 'Sarah Jenkins', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&q=80&w=600' },
          ].map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="text-center group"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 grayscale group-hover:grayscale-0 transition-all duration-500 rounded-sm">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="text-white text-xl font-serif font-bold mb-1 uppercase">{member.name}</h3>
              <p className="text-gold text-xs uppercase tracking-[0.2em]">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
