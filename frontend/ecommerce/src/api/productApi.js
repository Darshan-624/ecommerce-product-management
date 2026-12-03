
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
});

export const getProducts = () =>
    API.get("/products");

export const getProductById = (id) =>
    API.get(`/product/${id}`);

export const searchProducts = (keyword) =>
    API.get("/products/search", {
        params: { keyword }
    });

export const getProductsByCategory = (category) =>
    API.get(`/products/category/${encodeURIComponent(category)}`);

export const addProduct = (formData) =>
    API.post("/product/with-image", formData);

export const updateProduct = (id, formData) =>
    API.put(`/product/${id}/with-image`, formData);

export const deleteProduct = (id) =>
    API.delete(`/product/${id}`);

export const getProductImageUrl = (id) =>
    `${API.defaults.baseURL}/product/${id}/image`;

export default API;
