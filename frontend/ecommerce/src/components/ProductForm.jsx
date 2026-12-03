
import { useEffect, useState } from "react";

function ProductForm({ product, onSubmit, onCancel }) {

    const [form, setForm] = useState({
        name: "",
        description: "",
        brand: "",
        price: "",
        category: "",
        releaseDate: "",
        available: true,
        quantity: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (product) {
            setForm({
                name: product.name || "",
                description: product.description || "",
                brand: product.brand || "",
                price: product.price || "",
                category: product.category || "",
                releaseDate: product.releaseDate || "",
                available: product.available ?? true,
                quantity: product.quantity ?? ""
            });
        }
    }, [product]);

    useEffect(() => {
        if (!image) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [image]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, value);
        });

        if (image) {
            data.append("imageFile", image);
        }

        onSubmit(data);
    };

    return (
        <div className="modal-overlay">
            <div className="product-form-modal">

                <div className="form-heading">
                    <div>
                        <h2>{product ? "Update Product" : "Add Product"}</h2>
                        <p>Enter your product information below.</p>
                    </div>

                    <button onClick={onCancel} type="button">✕</button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Product Name</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Brand</label>
                            <input
                                name="brand"
                                value={form.brand}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Price (₹)</label>
                            <input
                                type="number"
                                name="price"
                                min="0.01"
                                step="0.01"
                                value={form.price}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <input
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Release Date</label>
                            <input
                                type="date"
                                name="releaseDate"
                                value={form.releaseDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Quantity</label>
                            <input
                                type="number"
                                name="quantity"
                                min="0"
                                value={form.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group full-width">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group full-width">
                            <label>Product Image</label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) =>
                                    setImage(e.target.files[0] || null)
                                }
                                required={!product}
                            />

                            {preview && (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="image-preview"
                                />
                            )}
                        </div>

                        <div className="form-group full-width checkbox-group">
                            <input
                                type="checkbox"
                                name="available"
                                checked={form.available}
                                onChange={handleChange}
                            />
                            <label>Product Available</label>
                        </div>

                    </div>

                    <div className="form-buttons">
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="primary-button">
                            {product ? "Save Changes" : "Add Product"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default ProductForm;
