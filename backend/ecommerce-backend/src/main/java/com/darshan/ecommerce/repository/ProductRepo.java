
package com.darshan.ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.darshan.ecommerce.model.Product;

public interface ProductRepo extends JpaRepository<Product, Long> {

}
