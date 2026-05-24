import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { AppContext } from "./Appcontext";
import { toast } from "react-toastify";

export const CartContext = createContext();

const CartContextProvider = (props) => {

    const { token, backend_url } = useContext(AppContext);
    const [cartItems, setCartItems] = useState({});

    const addToCart = async (itemId) => {
        if (!token) {
            toast.warning("Please login to add to cart");
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            cartData[itemId] += 1;
        } else {
            cartData[itemId] = 1;
        }
        setCartItems(cartData);

        try {
            await axios.post(backend_url + '/api/cart/add', { productId: itemId }, { headers: { token } })
            toast.success("Added to cart");
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const updateQuantity = async (itemId, quantity) => {
        let cartData = structuredClone(cartItems);
        if (cartData[itemId] !== undefined) {
            cartData[itemId] = quantity;
            if (quantity === 0) delete cartData[itemId];
        }
        setCartItems(cartData);

        try {
            if (quantity === 0) {
                await axios.post(backend_url + '/api/cart/remove', { productId: itemId }, { headers: { token } })
            } else {
                await axios.post(backend_url + '/api/cart/update', { productId: itemId, quantity }, { headers: { token } })
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const checkout = async () => {
        try {
            await axios.post(backend_url + '/api/cart/checkout', {}, { headers: { token } });
            setCartItems({});
            toast.success("Order Placed Successfully!");
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const getCartData = async () => {
        try {
            if (token) {
                const response = await axios.post(backend_url + '/api/cart/get', {}, { headers: { token } })
                if (response.data.success) {
                    setCartItems(response.data.cartData);
                }
            } else {
                setCartItems({});
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getCartData();
    }, [token])

    const value = {
        cartItems, addToCart, updateQuantity, checkout, setCartItems, getCartData
    }

    return (
        <CartContext.Provider value={value}>
            {props.children}
        </CartContext.Provider>
    )

}

export default CartContextProvider;
