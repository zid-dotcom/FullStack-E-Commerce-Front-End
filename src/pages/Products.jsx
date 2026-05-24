import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/Appcontext';
import { CartContext } from '../context/CartContext';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ShoppingCart, Star, Heart } from 'lucide-react';

function Products() {
  const navigate = useNavigate();
  const [filterproducts, setfilterproducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const { products, token, wishlist, toggleWishlist } = useContext(AppContext);
  const { addToCart } = useContext(CartContext);
  const { category } = useParams();

  const categories = ['All', 'Beauty', 'Fragrances', 'Furniture', 'Groceries'];

  const Applyfilter = () => {
    if (category) {
      const data = products.filter((item) => item.category === category);
      setfilterproducts(data);
      setActiveCategory(category.charAt(0).toUpperCase() + category.slice(1));
    } else {
      setfilterproducts(products);
      setActiveCategory('All');
    }
  };

  useEffect(() => {
    Applyfilter();
  }, [products, category]);

  const handleCategoryClick = (cat) => {
    if (cat === 'All') {
      navigate('/products');
    } else {
      navigate(`/products/${cat.toLowerCase()}`);
    }
  };

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-border pb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Our <span className="text-primary-500 font-serif">Collection.</span>
            </h1>
            <p className="text-foreground/60 text-lg">
              Explore our curated selection of premium products tailored just for you.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar / Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-64 shrink-0"
          >
            <div className="sticky top-32 glass-card p-6 rounded-2xl">
              <div className="flex items-center gap-2 font-serif font-bold text-lg mb-6 border-b border-border pb-4">
                <Filter size={20} className="text-primary-500" />
                Categories
              </div>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => handleCategoryClick(cat)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                        activeCategory === cat 
                          ? 'bg-foreground text-background shadow-md' 
                          : 'text-foreground/70 hover:bg-surface-100 hover:text-primary-600'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Product Grid */}
          <div className="flex-1">
            {filterproducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 glass-card rounded-2xl">
                <p className="text-xl font-serif text-foreground/50">No products found in this category.</p>
                <button 
                  onClick={() => navigate('/products')}
                  className="mt-4 text-primary-500 hover:underline font-medium"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filterproducts.map((item) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      key={item._id}
                      className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border shadow-subtle hover:shadow-hover transition-all duration-300 cursor-pointer"
                      onClick={() => navigate(`/booking/${item._id}`)}
                    >
                      {/* Image Container */}
                      <div className="relative aspect-[4/5] overflow-hidden bg-surface-100">
                        <img 
                          src={item.image} 
                          alt={item.brand} 
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation();
                              if (!token) {
                                import('react-toastify').then(({ toast }) => toast.warning('Please login to add to wishlist'));
                                navigate('/login');
                                return;
                              }
                              toggleWishlist(item._id);
                              if (wishlist.includes(item._id)) {
                                import('react-toastify').then(({ toast }) => toast.info('Removed from wishlist'));
                              } else {
                                import('react-toastify').then(({ toast }) => toast.success('Added to wishlist!'));
                              }
                            }}
                            className="bg-background/90 backdrop-blur text-foreground p-2 rounded-full hover:bg-primary-500 hover:text-white transition-colors shadow-sm"
                          >
                            <Heart size={18} fill={wishlist.includes(item._id) ? "currentColor" : "none"} className={wishlist.includes(item._id) ? "text-primary-500 hover:text-white" : ""} />
                          </button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-xs text-primary-600 font-medium tracking-wider uppercase">
                            {item.category}
                          </p>
                          <div className="flex items-center gap-1 text-yellow-500 text-xs">
                            <Star size={12} fill="currentColor" />
                            <span className="text-foreground/70">4.5</span>
                          </div>
                        </div>
                        
                        <h3 className="font-semibold text-lg text-foreground line-clamp-1 mb-4 group-hover:text-primary-500 transition-colors">
                          {item.brand}
                        </h3>
                        
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                          <span className="font-bold text-xl">${item.price}</span>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              if (!token) {
                                import('react-toastify').then(({ toast }) => toast.warning('Please login to add items to cart'));
                                navigate('/login');
                                return;
                              }
                              addToCart(item._id);
                            }} 
                            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary-600 transition-colors shadow-md hover:shadow-lg"
                          >
                            <ShoppingCart size={16} />
                            Add
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
