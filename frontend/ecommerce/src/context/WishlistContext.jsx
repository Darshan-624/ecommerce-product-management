
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

    const [wishlist, setWishlist] = useState(() => {

        try {
            return JSON.parse(
                localStorage.getItem("wishlist")
            ) || [];
        } catch {
            return [];
        }

    });

    useEffect(() => {

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    }, [wishlist]);

    const addToWishlist = (product) => {

        setWishlist(prev => {

            const exists = prev.some(
                item => item.id === product.id
            );

            if (exists) return prev;

            return [...prev, product];
        });
    };

    const removeFromWishlist = (id) => {

        setWishlist(prev =>
            prev.filter(item => item.id !== id)
        );
    };

    const isWishlisted = (id) => {

        return wishlist.some(
            item => item.id === id
        );
    };

    const toggleWishlist = (product) => {

        if (isWishlisted(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addToWishlist,
                removeFromWishlist,
                isWishlisted,
                toggleWishlist
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {

    const context = useContext(WishlistContext);

    if (!context) {
        throw new Error(
            "useWishlist must be used inside WishlistProvider"
        );
    }

    return context;
};
