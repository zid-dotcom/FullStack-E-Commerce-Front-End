import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../../components/ui/ProductCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would be an API call to your backend
    // Fetching the products we seeded earlier!
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/listproducts');
        if (response.ok) {
          const data = await response.json();
          // Let's just grab the first 8 products to show as featured
          setProducts(data.slice(0, 8));
        } else {
          // Fallback dummy data if backend is down
          setProducts([
            { id: 1, brand: 'GlowBeauty', name: 'Premium Face Cream', category: 'beauty', price: '45', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop', isNew: true },
            { id: 2, brand: 'ScentMagic', name: 'Ocean Breeze Perfume', category: 'fragrances', price: '85', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=600&auto=format&fit=crop', discount: 15 },
            { id: 3, brand: 'HomeComforts', name: 'Minimalist Lounge Chair', category: 'furniture', price: '190', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop' },
            { id: 4, brand: 'FreshFarm', name: 'Organic Avocado Set', category: 'groceries', price: '12', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop' },
          ]);
        }
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Trending <span className="text-primary-500 font-serif">Now.</span>
            </h2>
            <p className="text-foreground/60 text-lg">
              Discover our most popular products this week, carefully curated for you.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-6 md:mt-0"
          >
            <Link 
              to="/products" 
              className="group flex items-center gap-2 text-foreground font-semibold hover:text-primary-500 transition-colors"
            >
              View All Products
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse flex flex-col bg-card rounded-2xl overflow-hidden border border-border">
                <div className="aspect-[4/5] bg-surface-200"></div>
                <div className="p-5">
                  <div className="h-3 bg-surface-200 rounded w-1/4 mb-4"></div>
                  <div className="h-5 bg-surface-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-surface-200 rounded w-full mb-6"></div>
                  <div className="h-6 bg-surface-200 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products.map((product, index) => (
              <ProductCard key={product._id || product.id || index} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
