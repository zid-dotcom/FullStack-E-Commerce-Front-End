import React, { useContext, useState } from 'react';
import { AppContext } from '../context/Appcontext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Calendar, Camera, Edit2, Save, X } from 'lucide-react';

function Myprofile() {
  const [image, setimage] = useState(false);
  const [isEdit, setisEdit] = useState(false);

  const { inp, setinp, backend_url, token, getuserprofileData } = useContext(AppContext);

  const updateprofileData = async () => {
    try {
      const formData = new FormData();
      formData.append('name', inp.name);
      formData.append('address', inp.address);
      formData.append('gender', inp.gender);
      formData.append('dob', inp.dob);
      formData.append('phone', inp.phone);

      if (image) formData.append('image', image);

      const response = await axios.put(`${backend_url}/updateprofile`, formData, { headers: { token } });
      if (response.status === 200) {
        toast.success("Profile updated successfully");
        await getuserprofileData();
        setisEdit(false);
        setimage(false);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data || "An error occurred");
    }
  };

  const handleCancel = () => {
    setisEdit(false);
    setimage(false);
    getuserprofileData(); // Reset data
  };

  return (
    <div className="bg-surface-50 min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-10"
        >
          <User size={32} className="text-primary-500" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            My <span className="text-primary-500">Profile.</span>
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-subtle border border-border"
        >
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-[80px] opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
            {/* Left Column: Avatar */}
            <div className="flex flex-col items-center space-y-6 w-full md:w-1/3">
              <div className="relative group">
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl bg-surface-200">
                  <img 
                    src={image ? URL.createObjectURL(image) : (inp.image || 'https://via.placeholder.com/150')} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {isEdit && (
                  <label htmlFor="image" className="absolute bottom-2 right-2 bg-primary-500 text-white p-3 rounded-full cursor-pointer shadow-lg hover:bg-primary-600 transition-colors hover:scale-105 active:scale-95">
                    <Camera size={20} />
                    <input onChange={(e) => setimage(e.target.files[0])} type="file" id="image" hidden accept="image/*" />
                  </label>
                )}
              </div>
              
              <div className="text-center w-full">
                {isEdit ? (
                  <input 
                    value={inp.name || ''} 
                    onChange={(e) => setinp({ ...inp, name: e.target.value })} 
                    type="text" 
                    className="w-full px-4 py-2 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-center font-bold text-xl" 
                    placeholder="Your Name"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-foreground">{inp.name || 'User'}</h2>
                )}
                <p className="text-foreground/60 mt-1 flex items-center justify-center gap-2 text-sm font-medium">
                  <Mail size={16} /> {inp.email}
                </p>
              </div>
            </div>

            {/* Right Column: Info Details */}
            <div className="w-full md:w-2/3 space-y-8">
              <div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                  <User size={20} className="text-primary-500" /> Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground/60">Gender</label>
                    {isEdit ? (
                      <select 
                        value={inp.gender || ''}
                        onChange={(e) => setinp({ ...inp, gender: e.target.value })} 
                        className="w-full px-4 py-2.5 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      >
                        <option value="Not Selected">Not Selected</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    ) : (
                      <p className="text-foreground font-medium">{inp.gender || 'Not Selected'}</p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground/60">Date of Birth</label>
                    {isEdit ? (
                      <input 
                        value={inp.dob || ''}
                        onChange={(e) => setinp({ ...inp, dob: e.target.value })} 
                        type="date" 
                        className="w-full px-4 py-2.5 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" 
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-foreground font-medium">
                        <Calendar size={18} className="text-foreground/50" />
                        {inp.dob || 'Not Selected'}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                  <MapPin size={20} className="text-primary-500" /> Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground/60">Phone Number</label>
                    {isEdit ? (
                      <input 
                        value={inp.phone || ''}
                        onChange={(e) => setinp({ ...inp, phone: e.target.value })} 
                        type="text" 
                        className="w-full px-4 py-2.5 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" 
                        placeholder="Phone Number"
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-foreground font-medium">
                        <Phone size={18} className="text-foreground/50" />
                        {inp.phone || 'Not provided'}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground/60">Address</label>
                    {isEdit ? (
                      <textarea 
                        value={inp.address || ''}
                        onChange={(e) => setinp({ ...inp, address: e.target.value })} 
                        rows="3"
                        className="w-full px-4 py-3 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none" 
                        placeholder="Your full address..."
                      />
                    ) : (
                      <p className="text-foreground font-medium leading-relaxed">
                        {inp.address || 'Not provided'}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 flex flex-wrap gap-4">
                {isEdit ? (
                  <>
                    <button 
                      onClick={updateprofileData} 
                      className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                      <Save size={18} /> Save Changes
                    </button>
                    <button 
                      onClick={handleCancel} 
                      className="flex items-center gap-2 bg-surface-200 text-foreground px-8 py-3 rounded-full font-semibold hover:bg-surface-300 transition-all"
                    >
                      <X size={18} /> Cancel
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setisEdit(true)} 
                    className="flex items-center gap-2 bg-foreground text-background px-8 py-3 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    <Edit2 size={18} /> Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Myprofile;
