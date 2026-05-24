import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { AppContext } from '../../context/Appcontext';
import { CartContext } from '../../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { token, wishlist, toggleWishlist } = useContext(AppContext);
  const isWishlisted = wishlist.includes(product._id || product.id);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!token) {
      toast.warning('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(product._id || product.id);
  };

  const handleAddToWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!token) {
      toast.warning('Please login to add to wishlist');
      navigate('/login');
      return;
    }
    toggleWishlist(product._id || product.id);
    if (isWishlisted) {
      toast.info('Removed from wishlist');
    } else {
      toast.success('Added to wishlist!');
    }
  };

  const productUrl = `/booking/${product._id || product.id}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border shadow-subtle hover:shadow-hover transition-all duration-300 cursor-pointer"
      onClick={() => navigate(productUrl)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-100">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.image} 
          alt={product.brand || 'Product'} 
          className="w-full h-full object-cover object-center"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-foreground text-background text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute top-3 right-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2 translate-x-0 md:translate-x-4 md:group-hover:translate-x-0">
          <button 
            onClick={handleAddToWishlist}
            className="bg-background/90 backdrop-blur text-foreground p-2 rounded-full hover:bg-primary-500 hover:text-white transition-colors shadow-sm"
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-primary-500" : ""} />
          </button>
        </div>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-background border border-border text-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-600 hover:text-white transition-colors shadow-lg"
          >
            <ShoppingCart size={18} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow text-left">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs text-primary-600 font-medium tracking-wider uppercase">
            {product.category}
          </p>
          <div className="flex items-center gap-1 text-yellow-500 text-xs">
            <Star size={12} fill="currentColor" />
            <span className="text-foreground/70">{product.rating || '4.5'}</span>
          </div>
        </div>
        
        <h3 className="font-semibold text-lg text-foreground line-clamp-1 hover:text-primary-500 transition-colors">
          {product.brand || product.name}
        </h3>
        
        <p className="text-sm text-foreground/60 line-clamp-2 mt-1 mb-4 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center gap-2 mt-auto">
          <span className="font-bold text-lg">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-foreground/40 line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
