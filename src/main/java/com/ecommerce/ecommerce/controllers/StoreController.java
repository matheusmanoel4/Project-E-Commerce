
package com.ecommerce.ecommerce.controllers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.ecommerce.ecommerce.domain.store.entity.StorePhoto;
import com.ecommerce.ecommerce.domain.user.entity.UserRole;
import com.ecommerce.ecommerce.repositories.StoreRepository;
import com.ecommerce.ecommerce.repositories.StorePhotoRepository;
import com.ecommerce.ecommerce.repositories.ProductRepository;
import com.ecommerce.ecommerce.repositories.UserRepository;
import com.ecommerce.ecommerce.domain.store.dto.RequestStore;
import com.ecommerce.ecommerce.domain.store.dto.ResponseStore;
import com.ecommerce.ecommerce.domain.store.entity.Store;
import com.ecommerce.ecommerce.domain.user.entity.User;
import com.ecommerce.ecommerce.domain.product.dto.ResponseProduct;

import java.io.IOException;
import java.util.List;


@RestController // indica que é um rest
@RequestMapping("/stores")

public class StoreController {
    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private StorePhotoRepository storePhotoRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity getAllStores (){
        var allStores = storeRepository.findAll();
        return ResponseEntity.ok(allStores);
    }

    @GetMapping("/{id}")
    public ResponseEntity getAStore(@PathVariable Integer id){
        var store = storeRepository.findById(id);
        return ResponseEntity.ok(store);
    }

    @GetMapping("/{id}/products")
    public ResponseEntity getStoreProducts(@PathVariable Integer id) {
        // Verificar se a loja existe
        if (!storeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        // Buscar produtos da loja
        var products = productRepository.findByStore_Id(id)
            .stream()
            .map(ResponseProduct::new)
            .toList();
        
        return ResponseEntity.ok(products);
    }

    @GetMapping("/my")
    public ResponseEntity getMyStore(){
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User authenticatedUser = (User) auth.getPrincipal();
        var stores = storeRepository.findByOwner_id(authenticatedUser.getId());
        
        if (stores.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(new ResponseStore(stores.get(0)));
    }

    @PostMapping
    public ResponseEntity createStore(@RequestBody @Validated RequestStore data){
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User owner = (User) auth.getPrincipal();
        var newStore = new Store(data, owner);
        storeRepository.save(newStore);
        
        // Automaticamente promove o usuário para SELLER quando cria uma loja
        if (owner.getRole() != UserRole.admin) {
            owner.setRole(UserRole.seller);
            userRepository.save(owner);
        }
        
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity editStore(@PathVariable Integer id, @RequestBody @Validated RequestStore data) {
        Store editStore = storeRepository.getReferenceById(id);
        editStore.updateFromRequest(data);
        storeRepository.save(editStore);
        return ResponseEntity.ok(new ResponseStore(editStore));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteStore(@PathVariable Integer id) {
        storeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/photo")
    @Transactional
    public ResponseEntity uploadStorePhotos(@PathVariable Integer id, @RequestParam("files") List<MultipartFile> files) throws IOException {
        if (files == null || files.isEmpty() || files.stream().allMatch(MultipartFile::isEmpty)) {
            return ResponseEntity.badRequest().build();
        }

        var storeOptional = storeRepository.findById(id);
        if (storeOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Store store = storeOptional.get();
        MultipartFile firstFile = null;
        for (MultipartFile file : files) {
            if (file == null || file.isEmpty()) {
                continue;
            }

            if (firstFile == null) {
                firstFile = file;
            }

            storePhotoRepository.save(new StorePhoto(store, file.getBytes(), file.getContentType()));
        }

        if (firstFile != null) {
            // Keep backward compatibility using the first file as cover image.
            store.setImage(firstFile.getBytes());
            store.setImageContentType(firstFile.getContentType());
        }

        storeRepository.save(store);

        return ResponseEntity.ok(new ResponseStore(store));
    }

    @PutMapping("/{id}/photo")
    @Transactional
    public ResponseEntity replaceStorePhotos(@PathVariable Integer id, @RequestParam("files") List<MultipartFile> files) throws IOException {
        if (files == null || files.isEmpty() || files.stream().allMatch(MultipartFile::isEmpty)) {
            return ResponseEntity.badRequest().build();
        }

        var storeOptional = storeRepository.findById(id);
        if (storeOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Store store = storeOptional.get();
        storePhotoRepository.deleteByStore_Id(id);

        MultipartFile firstFile = null;
        for (MultipartFile file : files) {
            if (file == null || file.isEmpty()) {
                continue;
            }

            if (firstFile == null) {
                firstFile = file;
            }

            storePhotoRepository.save(new StorePhoto(store, file.getBytes(), file.getContentType()));
        }

        if (firstFile != null) {
            store.setImage(firstFile.getBytes());
            store.setImageContentType(firstFile.getContentType());
            storeRepository.save(store);
        }

        return ResponseEntity.ok(new ResponseStore(store));
    }

    @GetMapping("/{id}/photo")
    public ResponseEntity<byte[]> getStorePhoto(@PathVariable Integer id) {
        var firstPhoto = storePhotoRepository.findFirstByStore_IdOrderByIdAsc(id);
        if (firstPhoto.isPresent()) {
            StorePhoto photo = firstPhoto.get();
            String contentType = photo.getImageContentType() != null
                ? photo.getImageContentType()
                : MediaType.APPLICATION_OCTET_STREAM_VALUE;

            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .body(photo.getImage());
        }

        var storeOptional = storeRepository.findById(id);
        if (storeOptional.isEmpty() || storeOptional.get().getImage() == null) {
            return ResponseEntity.notFound().build();
        }

        Store store = storeOptional.get();
        String contentType = store.getImageContentType() != null
            ? store.getImageContentType()
            : MediaType.APPLICATION_OCTET_STREAM_VALUE;

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .body(store.getImage());
    }

    
}
