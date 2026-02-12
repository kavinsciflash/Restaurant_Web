import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-charcoal min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-gold font-serif italic text-xl mb-4">Get in Touch</h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 uppercase tracking-widest">Contact</h1>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-serif font-bold text-white mb-8">Reservation & Inquiries</h3>
            <p className="text-gray-400 mb-10 leading-relaxed">
              Whether you're looking to book a romantic dinner, a corporate event, or simply have a question about our menu, we're here to help. Reach out to us through any of the channels below.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin className="text-gold h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Our Location</h4>
                  <p className="text-gray-400">123 Urban Avenue, Gourmet District, Cityville, CV 12345</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="text-gold h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Phone</h4>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
                  <Mail className="text-gold h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Email</h4>
                  <p className="text-gray-400">reservations@urbanspice.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
                  <Clock className="text-gold h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Hours</h4>
                  <p className="text-gray-400">Mon-Thu: 17:00-22:00 | Fri-Sat: 17:00-23:30 | Sun: 12:00-21:00</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-charcoal/50 p-8 md:p-12 border border-gold/10 rounded-sm"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Your Email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                  <option className="bg-charcoal">Table Reservation</option>
                  <option className="bg-charcoal">Private Event</option>
                  <option className="bg-charcoal">General Inquiry</option>
                  <option className="bg-charcoal">Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Message</label>
                <textarea
                  rows="5"
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-charcoal py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 w-full h-96 bg-white/5 border border-gold/10 rounded-sm overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-center">
                <MapPin className="text-gold h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-gray-500 uppercase tracking-widest text-sm">Interactive Map Integration</p>
             </div>
          </div>
          {/* In a real scenario, we would embed a Google Map or similar here */}
          <div className="w-full h-full grayscale opacity-30">
             <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Map" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
