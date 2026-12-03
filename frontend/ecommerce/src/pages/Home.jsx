
import { useEffect, useMemo, useState } from "react";

import {
    getProducts,
    searchProducts,
    getProductsByCategory,
    addProduct,
    updateProduct,
    deleteProduct
} from "../api/productApi";

import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

function Home() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [saving, setSaving] = useState(false);

    const { addToCart } = useCart();
    const { showToast } = useToast();

    const categories = useMemo(() => [
        "All",
        ...new Set(
            products.map(p => p.category).filter(Boolean)
        )
    ], [products]);

    // Fetch all products
    const fetchProducts = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getProducts();

            setProducts(response.data);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to load products. Check backend connection."
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Search products
    const handleSearch = async (value) => {

        setSearch(value);
        setCategory("All");

        if (!value.trim()) {
            fetchProducts();
            return;
        }

        try {

            setLoading(true);

            const response = await searchProducts(value);

            setProducts(response.data);

        } catch {

            setError("Product search failed.");

        } finally {

            setLoading(false);

        }
    };

    // Filter category
    const handleCategory = async (value) => {

        setCategory(value);
        setSearch("");

        if (value === "All") {
            fetchProducts();
            return;
        }

        try {

            setLoading(true);

            const response = await getProductsByCategory(value);

            setProducts(response.data);

        } catch {

            setError("Unable to filter products.");

        } finally {

            setLoading(false);

        }
    };

    // Add or update product
    const handleSave = async (formData) => {

        try {

            setSaving(true);

            if (editingProduct) {

                await updateProduct(
                    editingProduct.id,
                    formData
                );

                showToast("Product updated successfully!");

            } else {

                await addProduct(formData);

                showToast("Product added successfully!");

            }

            setShowForm(false);
            setEditingProduct(null);

            setSearch("");
            setCategory("All");

            await fetchProducts();

        } catch (err) {

            showToast(
                err.response?.data?.message ||
                "Unable to save product.",
                "error"
            );

        } finally {

            setSaving(false);

        }
    };

    // Edit product
    const handleEdit = (product) => {

        setEditingProduct(product);
        setShowForm(true);

    };

    // Delete product
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {

            await deleteProduct(id);

            setProducts(prev =>
                prev.filter(product => product.id !== id)
            );

            showToast("Product deleted successfully!");

        } catch {

            showToast("Unable to delete product.", "error");

        }
    };

    // Open add form
    const openAddForm = () => {

        setEditingProduct(null);
        setShowForm(true);

    };

    return (
        <>

            {/* HERO SECTION */}

            <section className="hero" id="home">

                <div className="hero-content">

                    <span className="hero-tag">
                        THE SHOPSPHERE EXPERIENCE
                    </span>

                    <h1>
                        Discover Products.
                        <br />
                        <span>Shop Smarter.</span>
                    </h1>

                    <p>
                        Explore our collection of quality products
                        at amazing prices.
                    </p>

                    <a href="#products" className="hero-button">
                        Explore Products →
                    </a>

                </div>

                <div className="hero-decoration">
                    🛍️
                </div>

            </section>

            {/* PRODUCTS SECTION */}

            <section
                className="products-section"
                id="products"
            >

                <div className="section-heading">

                    <div>

                        <span className="section-tag">
                            OUR COLLECTION
                        </span>

                        <h2>Explore Products</h2>

                        <p>
                            Find exactly what you're looking for.
                        </p>

                    </div>

                    <button
                        className="add-button"
                        onClick={openAddForm}
                    >
                        + Add Product
                    </button>

                </div>

                {/* SEARCH AND FILTER */}

                <div className="filters">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e =>
                            handleSearch(e.target.value)
                        }
                    />

                    <select
                        value={category}
                        onChange={e =>
                            handleCategory(e.target.value)
                        }
                    >

                        {categories.map(item => (

                            <option key={item} value={item}>
                                {item === "All"
                                    ? "All Categories"
                                    : item}
                            </option>

                        ))}

                    </select>

                </div>

                {/* LOADING */}

                {loading && (
                    <div className="message">
                        Loading products...
                    </div>
                )}

                {/* ERROR */}

                {!loading && error && (

                    <div className="error-message">

                        {error}

                        <button onClick={fetchProducts}>
                            Retry
                        </button>

                    </div>

                )}

                {/* EMPTY PRODUCTS */}

                {!loading && !error && products.length === 0 && (

                    <div className="message">
                        No products found.
                    </div>

                )}

                {/* PRODUCT GRID */}

                {!loading && !error && products.length > 0 && (

                    <div className="product-grid">

                        {products.map(product => (

                            <ProductCard
                                key={product.id}
                                product={product}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onAddToCart={(product) => {

                                    addToCart(product);

                                    showToast(
                                        `${product.name} added to cart!`
                                    );

                                }}
                            />

                        ))}

                    </div>

                )}

            </section>

            {/* PRODUCT FORM */}

            {showForm && (

                <ProductForm
                    product={editingProduct}
                    onSubmit={handleSave}
                    saving={saving}
                    onCancel={() => {

                        setShowForm(false);
                        setEditingProduct(null);

                    }}
                />

            )}

        </>
    );
}

export default Home;
