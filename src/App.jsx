import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout Components (New Premium Design)
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home/Home'; // New redesigned Home page
import About from './pages/About'; // Original About
import Contact from './pages/Contact'; // Original Contact
import Login from './pages/Login'; // Original Login
import MyBooking from './pages/MyBooking'; // Original Bookings
import Myprofile from './pages/Myprofile'; // Original Profile
import Products from './pages/Products'; // Original Products
import Booking from './pages/Booking'; // Original Booking details
import Cart from './pages/Cart'; // Original Cart
import Wishlist from './pages/Wishlist'; // New Wishlist page

function App() {
  const location = useLocation();

  return (
    <div className='min-h-screen flex flex-col font-sans bg-background text-foreground selection:bg-primary-500 selection:text-white'>
      <ScrollToTop />
      <ToastContainer position="bottom-right" />
      
      {/* New Premium Navbar */}
      <Navbar />
      
      <main className='flex-1'>
        {/* Animated Page Transitions */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            
            {/* New Redesigned Home */}
            <Route path='/' element={<Home />} />
            
            {/* Original Functionality Pages */}
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/login' element={<Login />} />
            <Route path='/booking/:proctId' element={<Booking />} />
            <Route path='/myprofile' element={<Myprofile />} />
            
            {/* Note: The old navbar had /products, the new one will link to it */}
            <Route path='/products' element={<Products />} />
            <Route path='/products/:category' element={<Products />} />
            
            {/* Cart & Bookings */}
            <Route path='/mybookings' element={<MyBooking />} />
            <Route path='/cart' element={<Cart />} />
            
            {/* Wishlist */}
            <Route path='/wishlist' element={<Wishlist />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* New Premium Footer */}
      <Footer />
    </div>
  );
}

export default App;
