
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import ThemeToggle from "./ThemeToggle";

function Navbar() {

    const { cartCount } = useCart();

    const navigate = useNavigate();

    return (

        <nav className="navbar">

            {/* BRAND */}

            <Link to="/" className="brand">

                <span className="brand-icon">
                    S
                </span>

                ShopSphere

            </Link>

            {/* NAVIGATION LINKS */}

            <div className="nav-links">

                <NavLink to="/" end>
                    Home
                </NavLink>

                <a href="/#products">
                    Products
                </a>

                <NavLink to="/wishlist">
                    Wishlist
                </NavLink>

            </div>

            {/* NAVIGATION ACTIONS */}

            <div className="nav-actions">

                {/* Theme Toggle */}

                <ThemeToggle />

                {/* Cart Button */}

                <button
                    className="cart-button"
                    type="button"
                    onClick={() => navigate("/cart")}
                >

                    🛒 Cart

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </button>

            </div>

        </nav>

    );
}

export default Navbar;
