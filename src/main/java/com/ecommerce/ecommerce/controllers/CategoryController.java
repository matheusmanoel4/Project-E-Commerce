package com.ecommerce.ecommerce.controllers;

import com.ecommerce.ecommerce.domain.category.dto.RequestCategory;
import com.ecommerce.ecommerce.domain.category.dto.ResponseCategory;
import com.ecommerce.ecommerce.domain.category.entity.Category;
import com.ecommerce.ecommerce.repositories.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/categories")
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;

    @GetMapping
    public ResponseEntity getAllCategories() {
        var allCategories = categoryRepository.findAll()
            .stream()
            .map(ResponseCategory::new)
            .toList();

        return ResponseEntity.ok(allCategories);
    }

    @GetMapping("/{id}")
    public ResponseEntity getACategory(@PathVariable Integer id) {
        var category = categoryRepository.findById(id)
            .map(ResponseCategory::new);

        if (category.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(category.get());
    }

    @PostMapping
    public ResponseEntity createCategory(@RequestBody @Validated RequestCategory data) {
        Category newCategory = new Category();
        newCategory.setDescription(data.description());

        if (data.active() != null) {
            newCategory.setActive(data.active());
        }

        categoryRepository.save(newCategory);
        return ResponseEntity.ok(new ResponseCategory(newCategory));
    }

    @PutMapping("/{id}")
    public ResponseEntity editCategory(@PathVariable Integer id, @RequestBody @Validated RequestCategory data) {
        var categoryOptional = categoryRepository.findById(id);

        if (categoryOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Category editCategory = categoryOptional.get();
        editCategory.updateFromRequest(data);
        categoryRepository.save(editCategory);

        return ResponseEntity.ok(new ResponseCategory(editCategory));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteCategory(@PathVariable Integer id) {
        if (!categoryRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        categoryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}