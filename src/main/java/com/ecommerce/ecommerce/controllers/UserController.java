package com.ecommerce.ecommerce.controllers;


import com.ecommerce.ecommerce.domain.RequestUser;
import com.ecommerce.ecommerce.domain.User;
import com.ecommerce.ecommerce.domain.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController // indica que é um rest
@RequestMapping("/users")
public class UserController {
    // post, get, delete, put
    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity getAllUsers (){
        var allUsers = userRepository.findAll();
        return ResponseEntity.ok(allUsers);
    }

    @GetMapping("/{id}")
    public ResponseEntity getAUser(@PathVariable Integer id){
        var user = userRepository.findById(id);
        return ResponseEntity.ok(user);
    }

    @PostMapping
    public ResponseEntity creatUser(@RequestBody @Validated RequestUser data){
        var newUser = new User(data);
        userRepository.save(newUser);
        return ResponseEntity.ok(newUser);
    }
    @PutMapping("/{id}")
    public ResponseEntity editUser(@PathVariable Integer id, @RequestBody @Validated RequestUser data) {
        User editUser = userRepository.getReferenceById(id);
        editUser.updateFromRequest(data);
        userRepository.save(editUser);
        return ResponseEntity.ok(editUser);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity deleteUser(@PathVariable Integer id) {
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

}
