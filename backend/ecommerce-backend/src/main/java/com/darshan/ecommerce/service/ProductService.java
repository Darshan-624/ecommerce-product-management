
package com.darshan.ecommerce.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.darshan.ecommerce.model.Product;
import com.darshan.ecommerce.repository.ProductRepo;

import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;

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
    

public Product addProductWithImage(
        Product product,
        MultipartFile imageFile) throws IOException {

    if (imageFile != null && !imageFile.isEmpty()) {

        product.setImageName(imageFile.getOriginalFilename());

        product.setImageType(imageFile.getContentType());

        product.setImageData(imageFile.getBytes());
    }

    return repo.save(product);
}


public List<Product> searchProducts(String keyword) {
    return repo.findByNameContainingIgnoreCase(keyword);
}

public List<Product> getProductsByCategory(String category) {
    return repo.findByCategoryIgnoreCase(category);
}


public Optional<Product> updateProductWithImage(
        Long id,
        Product updatedProduct,
        MultipartFile imageFile) throws IOException {

    return repo.findById(id).map(existingProduct -> {

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setBrand(updatedProduct.getBrand());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setReleaseDate(updatedProduct.getReleaseDate());
        existingProduct.setAvailable(updatedProduct.isAvailable());
        existingProduct.setQuantity(updatedProduct.getQuantity());

        try {
            if (imageFile != null && !imageFile.isEmpty()) {

                existingProduct.setImageName(
                    imageFile.getOriginalFilename()
                );

                existingProduct.setImageType(
                    imageFile.getContentType()
                );

                existingProduct.setImageData(
                    imageFile.getBytes()
                );
            }
        } catch (IOException e) {
            throw new RuntimeException("Unable to process image", e);
        }

        return repo.save(existingProduct);
    });
}

private void validateImage(MultipartFile imageFile) {

    if (imageFile == null || imageFile.isEmpty()) {
        throw new IllegalArgumentException("Image is required");
    }

    String contentType = imageFile.getContentType();

    if (contentType == null ||
        !(contentType.equals("image/jpeg") ||
          contentType.equals("image/png") ||
          contentType.equals("image/webp"))) {

        throw new IllegalArgumentException(
            "Only JPEG, PNG and WEBP images are allowed"
        );
    }
}


}
