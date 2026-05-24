import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../context/Appcontext';
import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  const { token, settoken, wishlist } = useContext(AppContext);
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    settoken('');
    localStorage.removeItem('token');
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">
            LUMINA<span className="text-primary-500">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className="text-sm font-medium hover:text-primary-500 transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-500 transition-all group-hover:w-full"></span>
              </Link>
            ))}
            
            {token && (
              <>
                <Link to="/myprofile" className="text-sm font-medium hover:text-primary-500 transition-colors relative group">
                  My Profile
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-500 transition-all group-hover:w-full"></span>
                </Link>
                <Link to="/mybookings" className="text-sm font-medium hover:text-primary-500 transition-colors relative group">
                  My Bookings
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-500 transition-all group-hover:w-full"></span>
                </Link>
              </>
            )}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <Link to="/wishlist" className="hover:text-primary-500 transition-colors relative">
              <Heart size={20} />
              {wishlist && wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="hover:text-primary-500 transition-colors relative">
              <ShoppingCart size={20} />
              {Object.keys(cartItems).length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {Object.keys(cartItems).length}
                </span>
              )}
            </Link>

            {token ? (
              <button onClick={handleLogout} className="hidden md:flex items-center gap-2 hover:text-primary-500 transition-colors" title="Logout">
                <LogOut size={20} />
              </button>
            ) : (
              <Link to="/login" className="hidden md:block hover:text-primary-500 transition-colors">
                <User size={20} />
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl absolute top-full left-0 right-0"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-3 py-3 text-base font-medium hover:bg-surface-100 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {token && (
                <>
                  <Link
                    to="/myprofile"
                    className="block px-3 py-3 text-base font-medium hover:bg-surface-100 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/mybookings"
                    className="block px-3 py-3 text-base font-medium hover:bg-surface-100 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Bookings
                  </Link>
                </>
              )}

              <div className="flex items-center space-x-6 px-3 pt-4 border-t border-border mt-4">
                
                {token ? (
                  <button onClick={handleLogout} className="flex items-center space-x-2 text-sm font-medium text-red-500">
                    <LogOut size={18} /> <span>Logout</span>
                  </button>
                ) : (
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 text-sm font-medium">
                    <User size={18} /> <span>Login</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
