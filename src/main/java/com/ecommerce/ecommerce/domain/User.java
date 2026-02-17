package com.ecommerce.ecommerce.domain;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@EqualsAndHashCode(of = "id")
@Getter
@Setter
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String last_name;
    private String email;
    private String password;
    private String role;
    
    @Column(name = "created_at", updatable = false)
    private LocalDateTime created_at;

    public User(RequestUser requestUser){
        this.name = requestUser.name();
        this.last_name = requestUser.last_name();
        this.email = requestUser.email();
        this.password = requestUser.password();
        this.role = requestUser.role();

    }
    
    @PrePersist
    protected void onCreate() {
        this.created_at = LocalDateTime.now();
    }
    
    public void updateFromRequest(RequestUser requestUser) {
        if (requestUser.name() != null) {
            this.name = requestUser.name();
        }
        if (requestUser.last_name() != null) {
            this.last_name = requestUser.last_name();
        }
        if (requestUser.email() != null) {
            this.email = requestUser.email();
        }
        if (requestUser.password() != null) {
            this.password = requestUser.password();
        }
        if (requestUser.role() != null) {
            this.role = requestUser.role();
        }
    }
}
