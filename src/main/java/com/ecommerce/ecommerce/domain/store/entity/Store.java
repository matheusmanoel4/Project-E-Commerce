package com.ecommerce.ecommerce.domain.store.entity;
import com.ecommerce.ecommerce.domain.user.entity.User;
import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import com.ecommerce.ecommerce.domain.store.dto.RequestStore;
import java.time.LocalDateTime;

@Entity
@Table(name = "store")
@EqualsAndHashCode(of = "id")
@Getter
@Setter
@NoArgsConstructor
public class Store {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner; // pode pegar o id do usuário e buscar o usuário no banco de dados para associar a loja ao dono
    private String name; 
    private String description;
    private String email;
    private String phone;
    private String document; // CNPJ ou CPF

    @Column(name = "image", columnDefinition = "bytea")
    private byte[] image;

    @Column(name = "imagecontenttype")
    private String imageContentType;

    @Column(name = "document_type")
    private String documentType;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Store(RequestStore data, User owner) {
        this.name = data.name();
        this.description = data.description();
        this.email = data.email();
        this.phone = data.phone();
        this.document = data.document();
        this.documentType = data.documentType();
        this.owner = owner;
    }

    public void updateFromRequest(RequestStore data) {
        this.name = data.name();
        this.description = data.description();
        this.email = data.email();
        this.phone = data.phone();
        this.document = data.document();
        this.documentType = data.documentType();
    }

}