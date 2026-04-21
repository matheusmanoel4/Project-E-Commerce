package com.ecommerce.ecommerce.controllers;
import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.ecommerce.ecommerce.repositories.ProductRepository;
import com.ecommerce.ecommerce.domain.product.dto.RequestProduct;
import com.ecommerce.ecommerce.domain.product.entity.Product;
import com.ecommerce.ecommerce.domain.product.dto.ResponseProduct;


@RestController // indica que é um rest
@RequestMapping("/products")

public class ProductController {
    // post, get, delete, put
    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public ResponseEntity getAllProducts (){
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
        var newProduct = (new Product(data));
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

}

