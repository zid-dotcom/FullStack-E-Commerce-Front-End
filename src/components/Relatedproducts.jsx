import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/Appcontext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

function Relatedproducts({ category, proctId }) {
  const navigate = useNavigate();
  const { products } = useContext(AppContext);

  const [filterproducts, setfilterproducts] = useState([]);

  useEffect(() => {
    if (products.length > 0 && category) {
      const categoryfilteredproducts = products.filter(
        (item) => item.category === category && item._id !== proctId
      );
      setfilterproducts(categoryfilteredproducts);
    }
  }, [products, proctId, category]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full max-w-6xl mx-auto">
      {filterproducts.slice(0, 3).map((item, index) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          onClick={() => navigate(`/booking/${item._id}`)}
          key={item._id}
          className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border shadow-subtle hover:shadow-hover transition-all duration-300 cursor-pointer"
        >
          {/* Image Container */}
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-100">
            <img
              src={item.image}
              alt={item.brand}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-grow text-left">
            <div className="flex justify-between items-start mb-2">
              <p className="text-xs text-primary-600 font-medium tracking-wider uppercase">
                {item.category}
              </p>
              <div className="flex items-center gap-1 text-yellow-500 text-xs">
                <Star size={12} fill="currentColor" />
                <span className="text-foreground/70">4.5</span>
              </div>
            </div>

            <h3 className="font-semibold text-lg text-foreground line-clamp-1 mb-2 group-hover:text-primary-500 transition-colors">
              {item.brand}
            </h3>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
              <span className="font-bold text-lg">${item.price}</span>
              <span className="text-sm font-medium text-primary-600 group-hover:underline">View Details</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Relatedproducts;
