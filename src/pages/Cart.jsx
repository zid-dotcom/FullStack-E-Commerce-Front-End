import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/Appcontext';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { products, token } = useContext(AppContext);
  const { cartItems, updateQuantity, checkout } = useContext(CartContext);
  const navigate = useNavigate();

  const [cartData, setCartData] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      let total = 0;
      for (const items in cartItems) {
        if (cartItems[items] > 0) {
          const product = products.find((product) => product._id === items);
          if (product) {
            tempData.push({
              _id: items,
              quantity: cartItems[items],
              productData: product
            });
            let price = parseFloat(product.price.replace(/[^0-9.-]+/g, ""));
            if (isNaN(price)) price = 0;
            total += price * cartItems[items];
          }
        }
      }
      setCartData(tempData);
      setTotalAmount(total);
    }
  }, [cartItems, products]);

  const handleCheckout = async () => {
    if (!token) {
      toast.warning('Please login to checkout');
      navigate('/login');
      return;
    }
    
    if (cartData.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setIsCheckingOut(true);
    try {
      await checkout(); // Assuming this throws on error
      navigate('/mybookings');
    } catch (error) {
      console.error(error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        <div className="mb-12 border-b border-border pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Your <span className="text-primary-500 font-serif">Cart.</span>
            </h1>
            <p className="text-foreground/60 mt-2">Review your items before proceeding to checkout.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-primary-500 bg-primary-50 px-4 py-2 rounded-full font-medium">
            <ShoppingBag size={18} />
            {cartData.length} Items
          </div>
        </div>

        {cartData.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 glass-card rounded-3xl"
          >
            <ShoppingBag size={64} className="text-foreground/20 mb-6" />
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Your cart is empty</h2>
            <p className="text-foreground/60 mb-8 max-w-md text-center">Looks like you haven't added anything to your cart yet. Explore our collection to find something you love.</p>
            <button 
              onClick={() => navigate('/products')}
              className="bg-foreground text-background px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 transition-colors shadow-lg flex items-center gap-2"
            >
              Continue Shopping <ArrowRight size={18} />
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cartData.map((item) => {
                  const product = item.productData;
                  return (
                    <motion.div 
                      key={item._id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, height: 0, marginBottom: 0, overflow: 'hidden' }}
                      className="glass-card p-4 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6 border border-border"
                    >
                      <div className="w-full sm:w-28 aspect-square rounded-xl overflow-hidden bg-surface-100 shrink-0 cursor-pointer" onClick={() => navigate(`/booking/${product._id}`)}>
                        <img className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src={product.image} alt={product.brand} />
                      </div>
                      
                      <div className="flex-1 flex flex-col sm:flex-row justify-between w-full gap-4">
                        <div className="flex flex-col">
                          <p className="text-xs text-primary-600 font-bold tracking-wider uppercase mb-1">{product.category}</p>
                          <h3 onClick={() => navigate(`/booking/${product._id}`)} className="text-lg font-bold text-foreground hover:text-primary-600 cursor-pointer transition-colors mb-2">{product.brand}</h3>
                          <p className="text-xl font-bold text-foreground mt-auto">${parseFloat(product.price.replace(/[^0-9.-]+/g, "") || 0).toFixed(2)}</p>
                        </div>

                        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4 mt-2 sm:mt-0">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 bg-surface-200 rounded-full px-1 py-1">
                            <button 
                              onClick={() => updateQuantity(item._id, item.quantity - 1)} 
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-foreground hover:bg-primary-50 hover:text-primary-600 transition-colors shadow-sm"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-semibold w-4 text-center text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item._id, item.quantity + 1)} 
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-foreground hover:bg-primary-50 hover:text-primary-600 transition-colors shadow-sm"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button 
                            onClick={() => updateQuantity(item._id, 0)} 
                            className="text-foreground/40 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-32 glass-card p-8 rounded-3xl border border-border">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Shipping</span>
                    <span className="text-green-500 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>
                
                <div className="border-t border-border pt-6 mb-8 flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-3xl font-bold text-foreground">${totalAmount.toFixed(2)}</span>
                </div>

                <button 
                  onClick={handleCheckout} 
                  disabled={isCheckingOut}
                  className="w-full bg-foreground text-background py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? (
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
                  ) : (
                    <>Proceed to Checkout <ArrowRight size={18} /></>
                  )}
                </button>

                <div className="mt-6 flex items-center justify-center gap-2 text-foreground/50 text-xs">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  Secure SSL Checkout
                </div>
              </div>
            </motion.div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
