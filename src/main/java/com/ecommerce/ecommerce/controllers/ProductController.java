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
import com.ecommerce.ecommerce.domain.product.dto.ResponseProductPhoto;
import com.ecommerce.ecommerce.domain.product.entity.ProductPhoto;
import com.ecommerce.ecommerce.repositories.ProductRepository;
import com.ecommerce.ecommerce.repositories.ProductPhotoRepository;
import com.ecommerce.ecommerce.repositories.StoreRepository;
import com.ecommerce.ecommerce.domain.product.dto.RequestProduct;
import com.ecommerce.ecommerce.domain.product.entity.Product;
import com.ecommerce.ecommerce.domain.product.dto.ResponseProduct;
import com.ecommerce.ecommerce.domain.store.entity.Store;
import com.ecommerce.ecommerce.domain.user.entity.User;

import java.io.IOException;
import java.util.List;


@RestController // indica que é um rest
@RequestMapping("/products")

public class ProductController {
    // post, get, delete, put
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private ProductPhotoRepository productPhotoRepository;
    @Autowired
    private StoreRepository storeRepository;

    @GetMapping
    public ResponseEntity getAllProducts (
        @RequestParam(value = "storeId", required = false) Integer storeId,
        @RequestParam(value = "categoryId", required = false) Integer categoryId
    ){
        if (storeId != null) {
            var products = productRepository.findByStore_Id(storeId)
                .stream()
                .map(ResponseProduct::new)
                .toList();
            return ResponseEntity.ok(products);
        }

        if (categoryId != null) {
            var products = productRepository.findByCategoryId(categoryId)
                .stream()
                .map(ResponseProduct::new)
                .toList();
            return ResponseEntity.ok(products);
        }

        var allProducts = productRepository.findAll().stream().map(ResponseProduct::new).toList();
        return ResponseEntity.ok(allProducts);
    }

    @GetMapping("/{id}")
    public ResponseEntity getAProducts(@PathVariable Integer id){
        var product = productRepository.findById(id).map(ResponseProduct::new);
        return ResponseEntity.ok(product);
    }

    @GetMapping("/name/{name}")
    public ResponseEntity getProductsByName(@PathVariable String name) {
        var products = productRepository.findByNameContainingIgnoreCase(name)
            .stream()
            .map(ResponseProduct::new)
            .toList();
        return ResponseEntity.ok(products);
    }


    @PostMapping
    public ResponseEntity creatProducts(@RequestBody @Validated RequestProduct data){
        // Obter usuário autenticado
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User authenticatedUser = (User) auth.getPrincipal();
        
        // Buscar loja do usuário autenticado
        var stores = storeRepository.findByOwner_id(authenticatedUser.getId());
        if (stores.isEmpty()) {
            return ResponseEntity.status(403).body("Usuário não tem loja vinculada");
        }
        
        Store userStore = stores.get(0);
        
        var newProduct = (new Product(data));
        newProduct.setStore(userStore);
        productRepository.save(newProduct);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity editProducts(@PathVariable Integer id, @RequestBody @Validated RequestProduct data) {
        Product editProduct = productRepository.getReferenceById(id);
        editProduct.updateFromRequest(data);
        productRepository.save(editProduct);
        return ResponseEntity.ok(new ResponseProduct(editProduct));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteProducts(@PathVariable Integer id) {
        productRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/photo")
    @Transactional
    public ResponseEntity uploadProductPhotos(@PathVariable Integer id, @RequestParam("files") List<MultipartFile> files) throws IOException {
        if (files == null || files.isEmpty() || files.stream().allMatch(MultipartFile::isEmpty)) {
            return ResponseEntity.badRequest().build();
        }

        var productOptional = productRepository.findById(id);
        if (productOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Product product = productOptional.get();
        MultipartFile firstFile = null;
        for (MultipartFile file : files) {
            if (file == null || file.isEmpty()) {
                continue;
            }

            if (firstFile == null) {
                firstFile = file;
            }

            productPhotoRepository.save(new ProductPhoto(product, file.getBytes(), file.getContentType()));
        }

        if (firstFile != null) {
            // Keep backward compatibility using the first file as cover image.
            product.setImage(firstFile.getBytes());
            product.setImageContentType(firstFile.getContentType());
        }

        productRepository.save(product);

        return ResponseEntity.ok(new ResponseProduct(product));
    }

    @PutMapping("/{id}/photo")
    @Transactional
    public ResponseEntity replaceProductPhotos(@PathVariable Integer id, @RequestParam("files") List<MultipartFile> files) throws IOException {
        if (files == null || files.isEmpty() || files.stream().allMatch(MultipartFile::isEmpty)) {
            return ResponseEntity.badRequest().build();
        }

        var productOptional = productRepository.findById(id);
        if (productOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Product product = productOptional.get();
        productPhotoRepository.deleteByProduct_Id(id);

        MultipartFile firstFile = null;
        for (MultipartFile file : files) {
            if (file == null || file.isEmpty()) {
                continue;
            }

            if (firstFile == null) {
                firstFile = file;
            }

            productPhotoRepository.save(new ProductPhoto(product, file.getBytes(), file.getContentType()));
        }

        if (firstFile != null) {
            product.setImage(firstFile.getBytes());
            product.setImageContentType(firstFile.getContentType());
            productRepository.save(product);
        }

        return ResponseEntity.ok(new ResponseProduct(product));
    }

    @GetMapping("/{id}/photo")
    public ResponseEntity<byte[]> getProductPhoto(@PathVariable Integer id) {
        var firstPhoto = productPhotoRepository.findFirstByProduct_IdOrderByIdAsc(id);
        if (firstPhoto.isPresent()) {
            ProductPhoto photo = firstPhoto.get();
            String contentType = photo.getImageContentType() != null
                ? photo.getImageContentType()
                : MediaType.APPLICATION_OCTET_STREAM_VALUE;

            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .body(photo.getImage());
        }

        var productOptional = productRepository.findById(id);
        if (productOptional.isEmpty() || productOptional.get().getImage() == null) {
            return ResponseEntity.notFound().build();
        }

        Product product = productOptional.get();
        String contentType = product.getImageContentType() != null
            ? product.getImageContentType()
            : MediaType.APPLICATION_OCTET_STREAM_VALUE;

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .body(product.getImage());
    }

    @GetMapping("/{id}/photos")
    public ResponseEntity getAllProductPhotos(@PathVariable Integer id) {
        var productOptional = productRepository.findById(id);
        if (productOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        var photos = productPhotoRepository.findByProduct_IdOrderByIdAsc(id)
            .stream()
            .map(ResponseProductPhoto::new)
            .toList();

        return ResponseEntity.ok(photos);
    }

    @GetMapping("/{id}/photos/{photoId}")
    public ResponseEntity<byte[]> getProductPhotoById(@PathVariable Integer id, @PathVariable Integer photoId) {
        var photoOptional = productPhotoRepository.findByIdAndProduct_Id(photoId, id);
        if (photoOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        ProductPhoto photo = photoOptional.get();
        String contentType = photo.getImageContentType() != null
            ? photo.getImageContentType()
            : MediaType.APPLICATION_OCTET_STREAM_VALUE;

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .body(photo.getImage());
    }

}

