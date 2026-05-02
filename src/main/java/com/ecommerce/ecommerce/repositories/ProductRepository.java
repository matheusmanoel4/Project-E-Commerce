package com.ecommerce.ecommerce.repositories;
import com.ecommerce.ecommerce.domain.product.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Integer> {
    
    // Busca por nome
    List<Product> findByNameContainingIgnoreCase(String name);
    
    // Busca por categoria
    //List<Product> findByCategory_id(Integer categoryId);
    
    // Busca produtos com estoque disponível
    List<Product> findByStockGreaterThan(int minStock);
    
    // Busca produtos por loja
    List<Product> findByStore_Id(Integer storeId);
    
    // Query customizada para filtros complexos
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :minPrice AND :maxPrice")
    List<Product> findByPriceRange(@Param("minPrice") Double minPrice, @Param("maxPrice") Double maxPrice);
}