import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-50 pt-20">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-100 rounded-full blur-[100px] opacity-50 -translate-y-1/4 translate-x-1/4 dark:bg-primary-900/20"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[100px] opacity-50 translate-y-1/4 -translate-x-1/4 dark:bg-blue-900/20"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col items-start text-left pt-10 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-block mb-6 px-5 py-2 rounded-full bg-primary-600 text-white text-sm font-bold tracking-wide shadow-md"
          >
            Introducing the Fall Collection
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] tracking-tight text-foreground mb-6"
          >
            Elevate Your <br />
            <span className="text-gradient">Everyday Style.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-foreground/70 mb-10 max-w-lg leading-relaxed"
          >
            Discover our curated selection of premium products designed to bring luxury and comfort into your everyday life.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link 
              to="/products" 
              className="group flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-medium text-base hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Shop Collection 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex items-center gap-8"
          >
            <div>
              <p className="text-3xl font-bold text-foreground">10k+</p>
              <p className="text-sm text-foreground/60">Happy Customers</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div>
              <p className="text-3xl font-bold text-foreground">4.9</p>
              <div className="flex text-yellow-500 text-sm">
                ★★★★★
              </div>
            </div>
          </motion.div>
        </div>

        {/* Image Grid Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative h-[600px] w-full hidden lg:block"
        >
          <div className="absolute top-10 left-0 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-background translate-y-10">
            <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop" alt="Hero Image 1" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-0 right-10 w-80 h-[450px] rounded-3xl overflow-hidden shadow-2xl z-10 border-4 border-background">
            <img src="https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop" alt="Hero Image 2" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-10 right-20 w-56 h-64 rounded-2xl overflow-hidden shadow-2xl z-30 border-4 border-background -translate-x-10">
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop" alt="Hero Image 3" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
