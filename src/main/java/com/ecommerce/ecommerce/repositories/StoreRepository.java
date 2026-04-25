package com.ecommerce.ecommerce.repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import com.ecommerce.ecommerce.domain.store.entity.Store;


public interface StoreRepository extends JpaRepository<Store, Integer> {
    // Busca por nome
    List<Store> findByNameContainingIgnoreCase(String name);
    
    // Busca lojas por dono
    List<Store> findByOwner_id(Integer ownerId);
} 




