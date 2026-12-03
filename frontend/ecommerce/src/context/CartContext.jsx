
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("cartItems")) || [];
        } catch {
            return [];
        }
    });

    // Save cart whenever it changes
    useEffect(() => {
        localStorage.setItem(
            "cartItems",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Add product to cart
    const addToCart = (product) => {

        if (!product.available || product.quantity <= 0) {
            return;
        }

        setCartItems(prev => {

            const existing = prev.find(
                item => item.id === product.id
            );

            if (existing) {

                if (existing.cartQuantity >= Number(product.quantity)) {
                    return prev;
                }

                return prev.map(item =>
                    item.id === product.id
                        ? {
                            ...item,
                            cartQuantity: item.cartQuantity + 1
                        }
                        : item
                );
            }

            return [
                ...prev,
                {
                    ...product,
                    cartQuantity: 1
                }
            ];
        });
    };

    // Increase quantity
    const increaseQuantity = (id) => {

        setCartItems(prev =>
            prev.map(item => {

                if (item.id === id) {

                    if (item.cartQuantity >= Number(item.quantity)) {
                        return item;
                    }

                    return {
                        ...item,
                        cartQuantity: item.cartQuantity + 1
                    };
                }

                return item;
            })
        );
    };

    // Decrease quantity
    const decreaseQuantity = (id) => {

        setCartItems(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            cartQuantity: item.cartQuantity - 1
                        }
                        : item
                )
                .filter(item => item.cartQuantity > 0)
        );
    };

    // Remove product
    const removeFromCart = (id) => {

        setCartItems(prev =>
            prev.filter(item => item.id !== id)
        );
    };

    // Clear entire cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Total number of products
    const cartCount = cartItems.reduce(
        (total, item) => total + item.cartQuantity,
        0
    );

    // Total price
    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.cartQuantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                cartTotal,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }

    return context;
};
