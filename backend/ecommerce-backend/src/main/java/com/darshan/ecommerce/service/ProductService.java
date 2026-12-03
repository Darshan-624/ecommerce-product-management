
package com.darshan.ecommerce.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.darshan.ecommerce.model.Product;
import com.darshan.ecommerce.repository.ProductRepo;

@Service
public class ProductService {

    private final ProductRepo repo;

    public ProductService(ProductRepo repo) {
        this.repo = repo;
    }

    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return repo.findById(id);
    }

    public Product addProduct(Product product) {
        return repo.save(product);
    }

    public Optional<Product> updateProduct(Long id, Product updatedProduct) {

        return repo.findById(id).map(existingProduct -> {

            existingProduct.setName(updatedProduct.getName());
            existingProduct.setDescription(updatedProduct.getDescription());
            existingProduct.setBrand(updatedProduct.getBrand());
            existingProduct.setPrice(updatedProduct.getPrice());
            existingProduct.setCategory(updatedProduct.getCategory());
            existingProduct.setReleaseDate(updatedProduct.getReleaseDate());
            existingProduct.setAvailable(updatedProduct.isAvailable());
            existingProduct.setQuantity(updatedProduct.getQuantity());

            return repo.save(existingProduct);
        });
    }

    public boolean deleteProduct(Long id) {

        if (!repo.existsById(id)) {
            return false;
        }

        repo.deleteById(id);
        return true;
    }
}
