
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";

// Context Providers
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./context/ToastContext";

function StoreLayout() {

    return (
        <div className="app">

            {/* Navigation */}
            <Navbar />

            {/* Application Routes */}
            <main>
                <Routes>

                    {/* Home Page */}
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    {/* Shopping Cart */}
                    <Route
                        path="/cart"
                        element={<Cart />}
                    />

                    {/* Individual Product */}
                    <Route
                        path="/products/:id"
                        element={<ProductDetails />}
                    />

                    {/* Wishlist */}
                    <Route
                        path="/wishlist"
                        element={<Wishlist />}
                    />

                </Routes>
            </main>

            {/* Footer */}
            <footer>
                <h3>ShopSphere</h3>

                <p>
                    Built with React, Spring Boot and MySQL.
                </p>

                <p>
                    © 2026 ShopSphere. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

function App() {

    return (

        <BrowserRouter>

            <ThemeProvider>

                <CartProvider>

                    <WishlistProvider>

                        <ToastProvider>

                            <StoreLayout />

                        </ToastProvider>

                    </WishlistProvider>

                </CartProvider>

            </ThemeProvider>

        </BrowserRouter>

    );
}

export default App;
