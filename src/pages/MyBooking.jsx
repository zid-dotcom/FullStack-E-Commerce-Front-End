import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/Appcontext";
import { toast } from "react-toastify";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Package, CreditCard, XCircle, CheckCircle, Clock, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

function MyBooking() {
  const { backend_url, token } = useContext(AppContext);
  const [data, setdata] = useState([]);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const fetchMyBookingData = async () => {
    try {
      const response = await axios.get(`${backend_url}/getbookings`, { headers: { token } });
      setdata(response.data);
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data || "Failed to fetch bookings");
    } finally {
      setIsLoading(false);
    }
  };

  const initpay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Booking Payment',
      description: "Booking Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const verifyRes = await axios.post(`${backend_url}/verifypayment`, response, { headers: { token } });
          if (verifyRes.status === 200) {
            toast.success("Payment completed successfully");
            await fetchMyBookingData();
          }
        } catch (err) {
          console.log(err.message);
          toast.error("Payment verification failed");
        }
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleRazerpayintegration = async (bookingId) => {
    try {
      const response = await axios.post(`${backend_url}/payment`, { bookingId }, { headers: { token } });
      initpay(response.data.order);
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data || "Payment initialization failed");
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        const response = await axios.put(`${backend_url}/cancelbooking`, { bookingId }, { headers: { token } });
        if (response.status === 200) {
          toast.success(response.data);
        }
        await fetchMyBookingData();
      } catch (err) {
        console.log(err);
        toast.error(err.response?.data || "Failed to cancel booking");
      }
    }
  };

  const handleRemoveFromUI = async (id) => {
    const confirm = window.confirm("Are you sure you want to permanently remove this order from your history?");
    if (!confirm) return;

    try {
      const response = await axios.delete(`${backend_url}/deleteuserbooking/${id}`, { headers: { token } });
      if (response.status === 200) {
        setdata(prev => prev.filter(item => item._id !== id));
        toast.success("Order removed permanently");
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data || "Failed to remove order");
    }
  };

  useEffect(() => {
    if (token) {
      fetchMyBookingData();
    } else {
      navigate('/login');
    }
  }, [token]);

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        <div className="mb-12 border-b border-border pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Order <span className="text-primary-500 font-serif">History.</span>
            </h1>
            <p className="text-foreground/60 mt-2">Manage your recent bookings and payments.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-primary-500 bg-primary-50 px-4 py-2 rounded-full font-medium">
            <Package size={18} />
            {data.length} Orders
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : data.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 glass-card rounded-3xl text-center"
          >
            <Package size={64} className="text-foreground/20 mb-6" />
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">No orders yet</h2>
            <p className="text-foreground/60 mb-8 max-w-md">You haven't placed any orders. Start exploring our collection to find something you love.</p>
            <button 
              onClick={() => navigate('/products')}
              className="bg-foreground text-background px-8 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors shadow-lg"
            >
              Shop Now
            </button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <AnimatePresence>
              {data.map((item, index) => (
                <motion.div 
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 md:p-8 rounded-3xl border border-border flex flex-col md:flex-row items-start md:items-center gap-8"
                >
                  {/* Product Image */}
                  <div 
                    onClick={() => navigate(`/booking/${item?.ProductData?._id}`)}
                    className="w-full md:w-32 aspect-square rounded-2xl overflow-hidden bg-surface-100 shrink-0 cursor-pointer shadow-sm group"
                  >
                    <img 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src={item?.ProductData?.image} 
                      alt={item?.ProductData?.brand} 
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col gap-2 w-full text-left">
                    <div className="flex items-center gap-3 mb-1">
                      {item.cancelled ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded uppercase tracking-wider">
                          <XCircle size={12} /> Cancelled
                        </span>
                      ) : item.payment ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded uppercase tracking-wider">
                          <CheckCircle size={12} /> Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded uppercase tracking-wider">
                          <Clock size={12} /> Pending Payment
                        </span>
                      )}
                      
                      <span className="text-xs text-foreground/40 font-mono">
                        Order #{item._id.slice(-8).toUpperCase()}
                      </span>
                    </div>

                    <h3 
                      onClick={() => navigate(`/booking/${item?.ProductData?._id}`)}
                      className="text-xl font-bold text-foreground hover:text-primary-600 cursor-pointer transition-colors"
                    >
                      {item?.ProductData?.brand}
                    </h3>
                    
                    <p className="text-sm text-foreground/60 line-clamp-2 mb-2 max-w-xl">
                      {item?.ProductData?.description}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-foreground">
                        ${item?.amount?.replace(/[^0-9.-]+/g, "") || item?.amount}
                      </p>
                      {item.quantity && item.quantity > 1 && (
                        <span className="text-sm font-medium text-foreground/60 bg-surface-100 px-2 py-1 rounded">
                          Qty: {item.quantity}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3 w-full md:w-48 shrink-0">
                    {!item.cancelled && !item.payment && (
                      <>
                        <button 
                          onClick={() => handleRazerpayintegration(item._id)} 
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
                        >
                          <CreditCard size={18} /> Pay Online
                        </button>
                        <button 
                          onClick={() => handleCancelBooking(item._id)} 
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border bg-white text-foreground/70 font-semibold hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all shadow-sm"
                        >
                          <XCircle size={18} /> Cancel Order
                        </button>
                      </>
                    )}

                    {item.payment && !item.cancelled && (
                      <button 
                        onClick={() => navigate(`/booking/${item?.ProductData?._id}`)}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground font-semibold hover:bg-surface-100 transition-all shadow-sm"
                      >
                        View Details
                      </button>
                    )}

                    {item.cancelled && (
                      <button 
                        onClick={() => handleRemoveFromUI(item._id)} 
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border bg-white text-foreground/70 font-semibold hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all shadow-sm"
                      >
                        <Trash2 size={18} /> Hide Order
                      </button>
                    )}
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBooking;
