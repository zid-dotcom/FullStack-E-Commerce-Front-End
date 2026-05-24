import React, { useContext } from 'react';
import { AppContext } from '../context/Appcontext';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ui/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, products } = useContext(AppContext);
  
  const wishlistProducts = products.filter(product => wishlist.includes(product._id || product.id));

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-10"
        >
          <Heart size={32} className="text-primary-500 fill-primary-100" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            My <span className="text-primary-500">Wishlist.</span>
          </h1>
        </motion.div>

        {wishlistProducts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 glass-card rounded-2xl"
          >
            <div className="w-24 h-24 bg-surface-100 rounded-full flex items-center justify-center mb-6">
              <Heart size={40} className="text-foreground/30" />
            </div>
            <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Your wishlist is empty</h2>
            <p className="text-foreground/60 mb-8 text-center max-w-md">
              Explore our collection and add your favorite items to your wishlist to keep track of them.
            </p>
            <Link 
              to="/products"
              className="bg-foreground text-background px-8 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors shadow-md"
            >
              Explore Products
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {wishlistProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product._id || product.id}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
