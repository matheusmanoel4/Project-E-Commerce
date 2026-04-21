package com.ecommerce.ecommerce.controllers;


import com.ecommerce.ecommerce.domain.user.dto.RegisterDTO;
import com.ecommerce.ecommerce.domain.user.dto.RequestUser;
import com.ecommerce.ecommerce.domain.user.dto.ResponseUser;
import com.ecommerce.ecommerce.domain.user.entity.User;
import com.ecommerce.ecommerce.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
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
        var allUsers = userRepository.findAll().stream().map(ResponseUser::new).toList();
        return ResponseEntity.ok(allUsers);
    }

    @GetMapping("/{id}")
    public ResponseEntity getAUsers(@PathVariable Integer id){
        var user = userRepository.findById(id).map(ResponseUser::new);
        return ResponseEntity.ok(user);
    }


    @PostMapping
    public ResponseEntity creatUsers(@RequestBody @Validated RegisterDTO data){
        if(this.userRepository.findByEmail(data.email()) != null) return  ResponseEntity.badRequest().build();
        String encryptedPassword = new BCryptPasswordEncoder().encode(data.password());
        var newUser = (new User(data));
        newUser.setPassword(encryptedPassword);
        userRepository.save(newUser);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity editUsers(@PathVariable Integer id, @RequestBody @Validated RequestUser data) {
        User editUser = userRepository.getReferenceById(id);
        editUser.updateFromRequest(data);
        userRepository.save(editUser);
        return ResponseEntity.ok(new ResponseUser(editUser));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteUsers(@PathVariable Integer id) {
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

}
