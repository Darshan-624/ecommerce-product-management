
import { Link } from "react-router-dom";

import { getProductImageUrl } from "../api/productApi";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

function Cart() {

    const {
        cartItems,
        cartCount,
        cartTotal,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
    } = useCart();

    const { showToast } = useToast();

    const formatPrice = (price) => {

        return Number(price).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    };

    // EMPTY CART
    if (cartItems.length === 0) {

        return (

            <main className="page-container">

                <div className="empty-state">

                    <div>🛒</div>

                    <h2>Your cart is empty!</h2>

                    <p>
                        Looks like you haven't added
                        anything to your cart yet.
                    </p>

                    <Link
                        to="/"
                        className="primary-button link-button"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </main>

        );

    }

    return (

        <main className="page-container">

            <div className="page-title-row">

                <div>

                    <span className="section-tag">
                        YOUR SHOPPING BAG
                    </span>

                    <h1>Shopping Cart</h1>

                    <p>
                        {cartCount} item(s) in your cart
                    </p>

                </div>

                <button
                    className="text-button danger-text"
                    onClick={() => {

                        clearCart();
                        showToast("Cart cleared!");

                    }}
                >
                    Clear Cart
                </button>

            </div>

            <div className="cart-layout">

                {/* CART PRODUCTS */}

                <section className="cart-items">

                    {cartItems.map(item => (

                        <article
                            className="cart-item"
                            key={item.id}
                        >

                            {/* PRODUCT IMAGE */}

                            <Link
                                to={`/products/${item.id}`}
                                className="cart-item-image"
                            >

                                {item.imageName ? (

                                    <img
                                        src={getProductImageUrl(item.id)}
                                        alt={item.name}
                                    />

                                ) : (

                                    <span>📦</span>

                                )}

                            </Link>

                            {/* PRODUCT DETAILS */}

                            <div className="cart-item-info">

                                <span className="category">
                                    {item.category}
                                </span>

                                <Link
                                    to={`/products/${item.id}`}
                                    className="cart-product-name"
                                >
                                    {item.name}
                                </Link>

                                <p>{item.brand}</p>

                                <strong>
                                    {formatPrice(item.price)}
                                </strong>

                                {/* QUANTITY */}

                                <div className="quantity-control">

                                    <button
                                        onClick={() =>
                                            decreaseQuantity(item.id)
                                        }
                                    >
                                        −
                                    </button>

                                    <span>
                                        {item.cartQuantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            increaseQuantity(item.id)
                                        }
                                        disabled={
                                            item.cartQuantity >=
                                            Number(item.quantity)
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                            </div>

                            {/* SUBTOTAL AND REMOVE */}

                            <div className="cart-item-end">

                                <strong>
                                    {formatPrice(
                                        Number(item.price) *
                                        item.cartQuantity
                                    )}
                                </strong>

                                <button
                                    className="text-button danger-text"
                                    onClick={() => {

                                        removeFromCart(item.id);

                                        showToast(
                                            "Product removed from cart"
                                        );

                                    }}
                                >
                                    Remove
                                </button>

                            </div>

                        </article>

                    ))}

                </section>

                {/* ORDER SUMMARY */}

                <aside className="order-summary">

                    <h2>Order Summary</h2>

                    <div>

                        <span>Total Items</span>

                        <strong>{cartCount}</strong>

                    </div>

                    <div>

                        <span>Subtotal</span>

                        <strong>
                            {formatPrice(cartTotal)}
                        </strong>

                    </div>

                    <div>

                        <span>Shipping</span>

                        <strong className="free-shipping">
                            FREE
                        </strong>

                    </div>

                    <div className="summary-total">

                        <span>Total</span>

                        <strong>
                            {formatPrice(cartTotal)}
                        </strong>

                    </div>

                    <button
                        className="primary-button checkout-button"
                        onClick={() => showToast(
                            "Checkout is not connected yet.",
                            "info"
                        )}
                    >
                        Proceed to Checkout
                    </button>

                    <Link
                        to="/"
                        className="continue-link"
                    >
                        ← Continue Shopping
                    </Link>

                </aside>

            </div>

        </main>

    );
}

export default Cart;
