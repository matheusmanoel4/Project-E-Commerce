package com.ecommerce.ecommerce.domain.user.entity;

import com.ecommerce.ecommerce.domain.user.dto.RegisterDTO;
import com.ecommerce.ecommerce.domain.user.dto.RequestUser;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "users")
@EqualsAndHashCode(of = "id")
@Getter
@Setter
@NoArgsConstructor
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String last_name;
    private String email;
    private String password;
    @Enumerated(EnumType.STRING)
    private UserRole role;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime created_at;

    public User(RegisterDTO data){
        this.name = data.name();
        this.last_name = data.last_name();
        this.email = data.email();
        this.password = data.password();
        this.role = data.role();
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

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        switch (this.role) {
            case admin:
                return List.of(
                    new SimpleGrantedAuthority("ROLE_ADMIN"),
                    new SimpleGrantedAuthority("ROLE_USER"),
                    new SimpleGrantedAuthority("ROLE_SELLER"),
                    new SimpleGrantedAuthority("ROLE_CUSTOMER")
                );
            case seller:
                return List.of(
                    new SimpleGrantedAuthority("ROLE_SELLER"),
                    new SimpleGrantedAuthority("ROLE_USER")
                );
            case custumer:
                return List.of(
                    new SimpleGrantedAuthority("ROLE_CUSTOMER"),
                    new SimpleGrantedAuthority("ROLE_USER")
                );
            case user:
            default:
                return List.of(new SimpleGrantedAuthority("ROLE_USER"));
        }
    }

    @Override
    public String getUsername() {
        return this.email;
    }

    @Override
    public boolean isEnabled() {
        return UserDetails.super.isEnabled();
    }
}
