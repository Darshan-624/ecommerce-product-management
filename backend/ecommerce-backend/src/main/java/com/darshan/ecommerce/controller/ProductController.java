
package com.darshan.ecommerce.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.darshan.ecommerce.model.Product;
import com.darshan.ecommerce.service.ProductService;

import jakarta.validation.Valid;

import java.io.IOException;

import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // Get all products
    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts() {

        return ResponseEntity.ok(service.getAllProducts());
    }

    // Get product by ID
    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {

        return service.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add product
    @PostMapping("/product")
    public ResponseEntity<Product> addProduct(
    		@Valid @RequestBody Product product) {

        Product savedProduct = service.addProduct(product);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedProduct);
    }

    // Update product
    @PutMapping("/product/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {

        return service.updateProduct(id, product)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete product
    @DeleteMapping("/product/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {

        boolean deleted = service.deleteProduct(id);

        if (deleted) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
    

@PostMapping(
    value = "/product/with-image",
    consumes = MediaType.MULTIPART_FORM_DATA_VALUE
)
public ResponseEntity<Product> addProductWithImage(
        @ModelAttribute Product product,
        @RequestParam("imageFile") MultipartFile imageFile)
        throws IOException {

    Product savedProduct =
            service.addProductWithImage(product, imageFile);

    return ResponseEntity.status(HttpStatus.CREATED)
            .body(savedProduct);
}


@GetMapping("/product/{id}/image")
public ResponseEntity<byte[]> getProductImage(
        @PathVariable Long id) {

    return service.getProductById(id)
            .filter(product ->
                    product.getImageData() != null
                    && product.getImageType() != null)
            .map(product -> ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(
                            product.getImageType()))
                    .body(product.getImageData()))
            .orElse(ResponseEntity.notFound().build());
}


@GetMapping("/products/search")
public ResponseEntity<List<Product>> searchProducts(
        @RequestParam String keyword) {

    return ResponseEntity.ok(
            service.searchProducts(keyword)
    );
}

@GetMapping("/products/category/{category}")
public ResponseEntity<List<Product>> getProductsByCategory(
        @PathVariable String category) {

    return ResponseEntity.ok(
            service.getProductsByCategory(category)
    );
}


@PutMapping(
    value = "/product/{id}/with-image",
    consumes = MediaType.MULTIPART_FORM_DATA_VALUE
)
public ResponseEntity<Product> updateProductWithImage(
        @PathVariable Long id,
        @Valid @ModelAttribute Product product,
        @RequestParam(value = "imageFile", required = false)
        MultipartFile imageFile) throws IOException {

    return service.updateProductWithImage(id, product, imageFile)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}


}
