import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../context/Appcontext';
import { CartContext } from '../context/CartContext';
import Relatedproducts from '../components/Relatedproducts';
import { toast } from 'react-toastify';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingCart, CreditCard, Heart, ChevronRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

function Booking() {
  const navigate = useNavigate();
  const { token, backend_url, products, toggleWishlist, wishlist } = useContext(AppContext);
  const { addToCart } = useContext(CartContext);
  const [proc, setproc] = useState(null);
  const { proctId } = useParams();

  const fetchproductbyId = () => {
    const data = products.find((item) => item._id === proctId);
    setproc(data);
  };

  useEffect(() => {
    fetchproductbyId();
    window.scrollTo(0, 0);
  }, [proctId, products]);

  const handleAddToCart = () => {
    if (!token) {
      toast.warning('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(proc._id);
  };

  const handleAddToWishlist = () => {
    if (!token) {
      toast.warning('Please login to add to wishlist');
      navigate('/login');
      return;
    }
    toggleWishlist(proc._id);
    if (wishlist.includes(proc._id)) {
      toast.info('Removed from Wishlist');
    } else {
      toast.success('Added to Wishlist!');
    }
  };

  const createbooking = async () => {
    try {
      if (!token) {
        toast.warning('Please login for booking products');
        return navigate('/login');
      }
      const response = await axios.post(`${backend_url}/book`, { proctId }, { headers: { token } });
      if (response.status === 200) {
        toast.success('Product Booked successfully');
        navigate('/mybookings');
      } else {
        toast.error('Something went wrong');
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data || "Booking failed");
    }
  };

  if (!proc) return <div className="min-h-screen flex items-center justify-center pt-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div></div>;

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-foreground/60 mb-8 font-medium">
          <button onClick={() => navigate('/')} className="hover:text-primary-600 transition-colors">Home</button>
          <ChevronRight size={14} />
          <button onClick={() => navigate(`/products/${proc.category.toLowerCase()}`)} className="hover:text-primary-600 transition-colors capitalize">{proc.category}</button>
          <ChevronRight size={14} />
          <span className="text-foreground">{proc.brand}</span>
        </div>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="sticky top-32">
              <div className="aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden glass-card border border-border shadow-2xl relative group">
                <img 
                  src={proc.image} 
                  alt={proc.brand} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Wishlist Button Overlay */}
                <button 
                  onClick={handleAddToWishlist}
                  className={`absolute top-6 right-6 w-12 h-12 backdrop-blur rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 ${
                    wishlist?.includes(proc._id) 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white/80 text-foreground hover:bg-primary-500 hover:text-white'
                  }`}
                >
                  <Heart size={22} className={wishlist?.includes(proc._id) ? "fill-white" : ""} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-2 flex items-center gap-4">
              <span className="uppercase tracking-widest text-primary-600 font-bold text-sm bg-primary-50 px-3 py-1 rounded-full">
                {proc.category}
              </span>
              <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium">
                <Star size={16} fill="currentColor" />
                <span className="text-foreground">4.8 (124 reviews)</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
              {proc.brand}
            </h1>
            
            <p className="text-3xl font-bold text-foreground mb-8">
              ${proc.price}
            </p>

            <div className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/60 mb-3 border-b border-border pb-2">Description</h3>
              <p className="text-foreground/70 leading-relaxed text-lg">
                {proc.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={handleAddToCart} 
                className="flex-1 glass-card border border-primary-200 bg-primary-50 hover:bg-primary-100 text-primary-700 font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow-md"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              
              <button 
                onClick={createbooking} 
                className="flex-1 bg-foreground text-background hover:bg-primary-600 font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <CreditCard size={20} />
                Buy Now
              </button>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-foreground/70">
                <ShieldCheck className="text-primary-500" size={24} />
                <span className="font-medium text-sm">2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-3 text-foreground/70">
                <Truck className="text-primary-500" size={24} />
                <span className="font-medium text-sm">Free Express Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-foreground/70">
                <RotateCcw className="text-primary-500" size={24} />
                <span className="font-medium text-sm">30-Day Returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="border-t border-border pt-20"
        >
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Complete the <span className="text-gradient">Look</span>
            </h2>
            <p className="text-foreground/60 text-lg max-w-2xl">
              Discover related items that perfectly complement your choice.
            </p>
          </div>
          
          <Relatedproducts category={proc.category} proctId={proctId} />
        </motion.div>

      </div>
    </div>
  );
}

export default Booking;
