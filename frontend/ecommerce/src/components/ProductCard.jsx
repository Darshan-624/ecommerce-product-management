
import { getProductImageUrl } from "../api/productApi";

function ProductCard({ product, onEdit, onDelete, onAddToCart }) {

    return (
        <div className="product-card">

            <div className="product-image">
                {product.imageName ? (
                    <img
                        src={getProductImageUrl(product.id)}
                        alt={product.name}
                    />
                ) : (
                    <div className="no-image">
                        No Image Available
                    </div>
                )}

                <span className={
                    product.available ? "stock in-stock" : "stock out-stock"
                }>
                    {product.available ? "In Stock" : "Unavailable"}
                </span>
            </div>

            <div className="product-info">

                <span className="category">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="brand-name">
                    {product.brand}
                </p>

                <p className="description">
                    {product.description}
                </p>

                <div className="price-row">
                    <h2>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </h2>

                    <span>{product.quantity} available</span>
                </div>

                <div className="card-actions">
                    <button
                        className="primary-button"
                        onClick={() => onAddToCart(product)}
                        disabled={!product.available || product.quantity <= 0}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="edit-button"
                        onClick={() => onEdit(product)}
                    >
                        Edit
                    </button>

                    <button
                        className="delete-button"
                        onClick={() => onDelete(product.id)}
                    >
                        Delete
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ProductCard;
