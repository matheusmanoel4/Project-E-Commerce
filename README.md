# E-Commerce Backend

Backend do projeto E-Commerce, construido com Spring Boot. Fornece autenticacao, catalogo de produtos, categorias, carrinho/checkout e recursos de loja.

## Stack

- Java 17
- Spring Boot (WebMVC, Security, Data JPA, Validation)
- PostgreSQL
- Flyway
- JWT (Auth0 Java JWT)
- Maven

## Requisitos

- Java 17
- Maven (ou use mvnw/mvnw.cmd)
- PostgreSQL

## Rodar localmente

1. Configure o banco e ajuste as propriedades em `src/main/resources/application.properties`.
2. Execute o servidor:
   ```bash
   ./mvnw spring-boot:run
   ```
   No Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

A API sobe em `http://localhost:8080`.

## Testes

```bash
./mvnw test
```

## Documentacao da API

- `API-DOCUMENTATION.md`

## Contribuicao

Abra uma issue ou PR com a mudanca proposta e os passos para reproduzir.
