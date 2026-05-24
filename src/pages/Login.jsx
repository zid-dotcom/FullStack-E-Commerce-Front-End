import React, { useContext, useState } from 'react';
import { AppContext } from '../context/Appcontext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [inp, setinp] = useState({ name: "", email: "", password: "" });
  const [Authstate, setAuthstate] = useState(false);
  const { backend_url, settoken, setuserName } = useContext(AppContext);

  const handleregister = async (e) => {
    e.preventDefault();
    try {
      const { name, email, password } = inp;
      if (!name || !email || !password) {
        toast.warning('Please enter all fields');
      } else {
        const response = await axios.post(`${backend_url}/register`, inp);
        if (response.status === 200) {
          toast.success("Registered successfully. Please login.");
          setAuthstate(false);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Registration failed");
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { email, password } = inp;
      if (!email || !password) {
        toast.warning('Please enter all fields');
      } else {
        const response = await axios.post(`${backend_url}/login`, inp);
        localStorage.setItem('token', response.data.token);
        settoken(response.data.token);
        setuserName(response.data.userName);
        toast.success("Login successfully");
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || "Login failed");
    }
  }

  const handleauthstate = () => setAuthstate(!Authstate);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[85vh] flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden bg-surface-50"
    >
      {/* Premium Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200/40 rounded-full blur-[120px] mix-blend-multiply"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-[120px] mix-blend-multiply"></div>

      <motion.div 
        initial={{ y: 20, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-10 shadow-xl border border-white/40">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
              {Authstate ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-foreground/60">
              {Authstate ? 'Sign up to get started' : 'Sign in to access your account'}
            </p>
          </div>

          <form onSubmit={Authstate ? handleregister : handleLogin} className="space-y-5">
            <AnimatePresence mode="popLayout">
              {Authstate && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-foreground/40">
                      <User size={18} />
                    </div>
                    <input 
                      value={inp.name} 
                      onChange={(e) => setinp({ ...inp, name: e.target.value })}
                      type="text"
                      placeholder="John Doe"
                      className="w-full pl-11 pr-4 py-3 bg-white/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all backdrop-blur-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-foreground/40">
                  <Mail size={18} />
                </div>
                <input 
                  value={inp.email} 
                  onChange={(e) => setinp({ ...inp, email: e.target.value })}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 ml-1">
                <label className="block text-sm font-medium text-foreground">Password</label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-foreground/40">
                  <Lock size={18} />
                </div>
                <input 
                  value={inp.password}
                  onChange={(e) => setinp({ ...inp, password: e.target.value })}
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-white/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="group w-full bg-foreground text-background font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-600 transition-colors shadow-lg mt-2"
            >
              {Authstate ? 'Sign Up' : 'Sign In'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-foreground/60 text-sm">
              {Authstate ? 'Already have an account?' : "Don't have an account?"}{" "}
              <button 
                onClick={handleauthstate}
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors underline-offset-4 hover:underline"
              >
                {Authstate ? 'Sign In' : 'Create one'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Login;
