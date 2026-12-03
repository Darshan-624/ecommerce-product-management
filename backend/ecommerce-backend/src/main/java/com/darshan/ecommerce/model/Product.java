
package com.darshan.ecommerce.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Column;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;



import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;


@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    
    @NotBlank(message = "Product name is required")
    private String name;
    

    @Column(length = 1000)
    @NotBlank(message = "Product description is required")
    private String description;

    @NotBlank(message = "Brand is required")
    private String brand;

    
    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01", message = "Price must be greater than zero")
    private BigDecimal price;

    @NotBlank(message = "Category is required")
    private String category;

    private LocalDate releaseDate;

    @NotNull(message = "Availability status is required")
    private boolean available;

    @Min(value = 0, message = "Quantity cannot be negative")

    private int quantity;
    
    private String imageName;

    private String imageType;

    @Lob
    @JsonIgnore
    private byte[] imageData;
    
    
    
}
