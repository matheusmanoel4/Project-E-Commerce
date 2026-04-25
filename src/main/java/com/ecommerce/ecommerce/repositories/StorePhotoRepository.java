package com.ecommerce.ecommerce.repositories;

import com.ecommerce.ecommerce.domain.store.entity.StorePhoto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StorePhotoRepository extends JpaRepository<StorePhoto, Integer> {
    Optional<StorePhoto> findFirstByStore_IdOrderByIdAsc(Integer storeId);
    void deleteByStore_Id(Integer storeId);
}
