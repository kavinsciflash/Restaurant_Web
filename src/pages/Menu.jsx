import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  Starters: [
    { name: 'Truffle Arancini', description: 'Wild mushroom risotto balls with truffle oil and parmesan', price: '$16' },
    { name: 'Seared Scallops', description: 'Pan-seared scallops with pea purée and crispy pancetta', price: '$22' },
    { name: 'Wagyu Beef Carpaccio', description: 'Thinly sliced Wagyu, capers, rocket, and mustard dressing', price: '$24' },
    { name: 'Heirloom Tomato Salad', description: 'Burrata, basil oil, and balsamic glaze', price: '$14' },
  ],
  Main: [
    { name: 'Herb-Crusted Lamb Rack', description: 'Roasted lamb with fondant potatoes and red wine jus', price: '$42' },
    { name: 'Pan-Seared Sea Bass', description: 'Saffron risotto, asparagus, and lemon butter sauce', price: '$38' },
    { name: 'Wild Mushroom Risotto', description: 'Arborio rice, porcini mushrooms, and truffle oil', price: '$28' },
    { name: 'Black Angus Ribeye', description: '300g ribeye with peppercorn sauce and triple-cooked chips', price: '$48' },
  ],
  Desserts: [
    { name: 'Valrhona Chocolate Fondant', description: 'Warm chocolate cake with vanilla bean ice cream', price: '$14' },
    { name: 'Classic Tiramisu', description: 'Espresso-soaked ladyfingers with mascarpone cream', price: '$12' },
    { name: 'Lemon Meringue Tart', description: 'Zesty lemon curd with toasted Italian meringue', price: '$13' },
    { name: 'Artisanal Cheese Plate', description: 'Selection of local cheeses with honey and crackers', price: '$18' },
  ],
  Drinks: [
    { name: 'Urban Old Fashioned', description: 'Bourbon, maple syrup, bitters, and orange peel', price: '$16' },
    { name: 'Spiced Pear Martini', description: 'Vodka, pear nectar, and cinnamon spice', price: '$15' },
    { name: 'Signature Sangria', description: 'Red wine, brandy, and seasonal fruits', price: '$14' },
    { name: 'Local Craft Beer', description: 'Selection of seasonal local brews', price: '$9' },
  ]
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Starters');

  return (
    <div className="bg-charcoal min-h-screen pt-32 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-gold font-serif italic text-xl mb-4">Our Culinary Selection</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 uppercase tracking-widest">The Menu</h1>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </motion.div>
      </div>

      {/* Category Tabs */}
      <div className="max-w-4xl mx-auto px-4 mb-16">
        <div className="flex flex-wrap justify-center gap-4 md:gap-12">
          {Object.keys(menuData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-sm uppercase tracking-[0.2em] font-bold transition-all duration-300 pb-2 border-b-2 ${
                activeCategory === category ? 'text-gold border-gold' : 'text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-5xl mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
          >
            {menuData[activeCategory].map((item, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  <div className="flex-grow border-b border-white/10 mx-4 border-dotted"></div>
                  <span className="text-gold font-bold">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed italic">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Specialty Banner */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="relative h-64 md:h-80 overflow-hidden rounded-sm">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000"
            alt="Menu Specialty"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="text-center">
              <h3 className="text-white text-3xl md:text-5xl font-serif font-bold mb-4 italic">Chef's Special</h3>
              <p className="text-gold uppercase tracking-[0.3em] font-bold">New seasonal menu coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
