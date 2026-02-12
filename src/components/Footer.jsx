import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-gold/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Utensils className="h-6 w-6 text-gold" />
              <span className="text-xl font-serif font-bold tracking-widest text-white">
                URBAN <span className="text-gold">SPICE</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Experience the finest fusion of urban flavours and traditional spices. A premium dining experience in the heart of the city.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-gold text-sm transition-colors">Home</Link></li>
              <li><Link to="/menu" className="text-gray-400 hover:text-gold text-sm transition-colors">Menu</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold text-sm transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-gold text-sm transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>123 Urban Avenue, Gourmet District</li>
              <li>Cityville, CV 12345</li>
              <li>+1 (555) 123-4567</li>
              <li>reservations@urbanspice.com</li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Opening Hours</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex justify-between"><span>Mon - Thu:</span> <span>17:00 - 22:00</span></li>
              <li className="flex justify-between"><span>Fri - Sat:</span> <span>17:00 - 23:30</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span>12:00 - 21:00</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} Urban Spice Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
