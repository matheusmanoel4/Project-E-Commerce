package com.ecommerce.ecommerce.repositories;

import com.ecommerce.ecommerce.domain.product.entity.ProductPhoto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductPhotoRepository extends JpaRepository<ProductPhoto, Integer> {
    Optional<ProductPhoto> findFirstByProduct_IdOrderByIdAsc(Integer productId);
    Optional<ProductPhoto> findByIdAndProduct_Id(Integer id, Integer productId);
    List<ProductPhoto> findByProduct_IdOrderByIdAsc(Integer productId);
    void deleteByProduct_Id(Integer productId);
}
