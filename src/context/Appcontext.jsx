import axios from "axios";
import { createContext, useEffect, useState } from "react";

 export const AppContext=createContext()

 const Appcontextprovider=({children})=>{
    
    
 


    const backend_url=import.meta.env.VITE_BACKEND_URL
    const [token,settoken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):'')


    // here we getting username through  login data 

    const [userName,setuserName]=useState([])

    //  here we  getting dummy products data
    const [products,setproducts]=useState([])

    // Wishlist state
    const [wishlist, setWishlist] = useState(() => {
        const saved = localStorage.getItem('wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    const toggleWishlist = (productId) => {
        setWishlist(prev => {
            if (prev.includes(productId)) {
                return prev.filter(id => id !== productId);
            } else {
                return [...prev, productId];
            }
        });
    };

    

    // here we getting userprofile data


    const [inp,setinp]=useState([])

    const getuserprofileData=async()=>{
        try{
            const data=await axios.get(`${backend_url}/getuserprofile`,{headers:{token}})
            console.log(data.data);
            setinp(data.data)
            
            
        }
        catch(err){
            console.log(err.response.data);

            
        }
    }

    useEffect(()=>{
        if(token){
        getuserprofileData()


        }

    },[token])


    


    

    const fetchproducts=async()=>{
        const response=await axios.get(`${backend_url}/listproducts`)
        console.log(response.data);
        setproducts(response.data)
        

    }


    useEffect(()=>{
        fetchproducts()

    },[])

    
    

    const value={
        products,
        token,
        backend_url,
        settoken,
        userName,setuserName,inp,setinp,getuserprofileData,fetchproducts,
        wishlist, toggleWishlist
    }
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>

        
    )
}

export default Appcontextprovider