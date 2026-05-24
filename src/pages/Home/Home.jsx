import React from 'react';
import Hero from './Hero';
import FeaturedProducts from './FeaturedProducts';
import Categories from './Categories';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Newsletter = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 bg-primary-900">
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
    </div>
    <div className="container mx-auto px-4 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-white"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
          Join the Lumina Club
        </h2>
        <p className="text-lg text-white/80 mb-10">
          Subscribe to our newsletter to receive exclusive offers, early access to new collections, and styling tips directly in your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 backdrop-blur-md"
            required
          />
          <button 
            type="submit" 
            className="px-8 py-4 bg-white text-primary-900 rounded-full font-bold hover:bg-primary-50 transition-colors shadow-lg"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </div>
  </section>
);

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Newsletter />
    </motion.div>
  );
};

export default Home;
