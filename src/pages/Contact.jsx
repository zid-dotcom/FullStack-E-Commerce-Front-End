import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

function Contact() {
  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-primary-500 font-semibold tracking-widest uppercase text-sm mb-4">Get in Touch</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
            We'd love to hear from <span className="text-primary-500 font-serif">you.</span>
          </h1>
          <p className="text-foreground/60 text-lg">
            Whether you have a question about our products, pricing, or anything else, our team is ready to answer all your questions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start max-w-7xl mx-auto">
          
          {/* Image / Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" 
                alt="Our Office" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-serif font-bold mb-1">Global Headquarters</h3>
                <p className="text-white/80 flex items-center gap-2">
                  <MapPin size={16} /> Washington, USA
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-border">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-4">
                  <Mail size={24} />
                </div>
                <h4 className="font-bold text-foreground mb-1">Email Us</h4>
                <p className="text-foreground/60 text-sm mb-3">Our friendly team is here to help.</p>
                <a href="mailto:zid@gmail.com" className="text-primary-600 font-medium hover:underline">zid@gmail.com</a>
              </div>
              
              <div className="glass-card p-6 rounded-2xl border border-border">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-4">
                  <Phone size={24} />
                </div>
                <h4 className="font-bold text-foreground mb-1">Call Us</h4>
                <p className="text-foreground/60 text-sm mb-3">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+10000000000" className="text-primary-600 font-medium hover:underline">(000) 000-0000</a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form / Careers */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-10"
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-border shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-[80px] -z-10 opacity-50"></div>
              
              <h3 className="text-3xl font-serif font-bold text-foreground mb-8">Careers at Lumina</h3>
              <p className="text-foreground/70 leading-relaxed mb-8">
                We're always looking for talented individuals to join our growing team. If you're passionate about e-commerce, design, and delivering exceptional customer experiences, we want to hear from you.
              </p>
              
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-foreground/80">
                  <div className="w-8 h-8 rounded-full bg-surface-200 flex items-center justify-center shrink-0">
                    <Clock size={14} className="text-foreground" />
                  </div>
                  <span>Flexible working hours & remote options</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/80">
                  <div className="w-8 h-8 rounded-full bg-surface-200 flex items-center justify-center shrink-0">
                    <StarIcon />
                  </div>
                  <span>Comprehensive health & wellness benefits</span>
                </div>
              </div>

              <button className="group w-full bg-foreground text-background font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-600 transition-colors shadow-lg">
                Explore Open Positions
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-foreground">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default Contact;
