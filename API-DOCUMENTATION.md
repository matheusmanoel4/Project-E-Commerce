# API Documentation - E-Commerce Backend

## Base URL

http://localhost:8080

## Autenticacao e autorizacao

- Login gera um JWT em `/auth/login`.
- Endpoints protegidos exigem header `Authorization: Bearer <token>`.
- Regras atuais:
- `GET /users` e `GET /users/{id}`: publico
- `POST/PUT/DELETE /users`: publico
- `GET /products`, `GET /products/{id}`, `GET /products/name/{name}`: publico
- `GET /products/{id}/photo`: publico
- `GET /products/{id}/photos`: publico
- `GET /products/{id}/photos/{photoId}`: publico
- `POST/PUT/DELETE /products`: requer `ROLE_SELLER` ou `ROLE_ADMIN`
- `POST /products/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN`
- `PUT /products/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN`
- `GET /stores`, `GET /stores/{id}`: publico
- `GET /stores/{id}/photo`: publico
- `POST/PUT/DELETE /stores`: requer `ROLE_SELLER` ou `ROLE_ADMIN`
- `POST /stores/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN`
- `PUT /stores/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN`

---

## Auth

### POST /auth/login

Autentica usuario e retorna token JWT.

Request body:

```json
{
  "email": "seller@email.com",
  "password": "123456"
}
```

Response 200:

```json
{
  "token": "<jwt-token>"
}
```

Possiveis erros:
- `400 Bad Request`: payload invalido
- `403 Forbidden`: credenciais invalidas

---

## Users

### GET /users

Lista usuarios.

Response 200:

```json
[
  {
    "id": 1,
    "name": "Joao",
    "last_name": "Silva",
    "email": "joao@email.com",
    "role": "seller"
  }
]
```

### GET /users/{id}

Busca usuario por id.

Response 200:

```json
{
  "id": 1,
  "name": "Joao",
  "last_name": "Silva",
  "email": "joao@email.com",
  "role": "seller"
}
```

### POST /users

Cria usuario.

Request body:

```json
{
  "name": "Joao",
  "last_name": "Silva",
  "email": "joao@email.com",
  "password": "123456",
  "role": "seller"
}
```

Response 200: sem corpo.

### PUT /users/{id}

Atualiza usuario.

Request body:

```json
{
  "name": "Joao Atualizado",
  "last_name": "Silva",
  "email": "joao.novo@email.com",
  "password": "nova_senha",
  "role": "admin"
}
```

Response 200:

```json
{
  "id": 1,
  "name": "Joao Atualizado",
  "last_name": "Silva",
  "email": "joao.novo@email.com",
  "role": "admin"
}
```

### DELETE /users/{id}

Remove usuario.

Response 204: sem corpo.

---

## Products

### GET /products

Lista produtos.

Response 200:

```json
[
  {
    "id": 1,
    "name": "Camisa",
    "description": "Camisa preta",
    "price": 89.9,
    "category_id": 1,
    "stock": 10
  }
]
```

### GET /products/{id}

Busca produto por id.

### GET /products/name/{name}

Busca produtos por nome (contains, case-insensitive).

Exemplo:
- `GET /products/name/cam`

### POST /products

Cria produto.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Request body:

```json
{
  "name": "Camisa",
  "description": "Camisa preta",
  "price": 89.9,
  "category_id": 1,
  "stock": 10
}
```

Response 200: sem corpo.

### PUT /products/{id}

Atualiza produto.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Request body:

```json
{
  "name": "Camisa nova",
  "description": "Camisa preta premium",
  "price": 99.9,
  "category_id": 1,
  "stock": 5
}
```

Response 200:

```json
{
  "id": 1,
  "name": "Camisa nova",
  "description": "Camisa preta premium",
  "price": 99.9,
  "category_id": 1,
  "stock": 5
}
```

### DELETE /products/{id}

Remove produto.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Response 204: sem corpo.

### POST /products/{id}/photo

Adiciona uma ou mais fotos ao produto.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Content-Type:
- `multipart/form-data`

Form-data:
- `files` (File, repetir o mesmo campo para enviar mais de um arquivo)

Response 200:
- retorna o produto atualizado (ResponseProduct)

### PUT /products/{id}/photo

Substitui todas as fotos atuais do produto pelas novas enviadas.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Content-Type:
- `multipart/form-data`

Form-data:
- `files` (File, repetir o mesmo campo para enviar mais de um arquivo)

Response 200:
- retorna o produto atualizado (ResponseProduct)

### GET /products/{id}/photo

Baixa/exibe apenas a foto de capa (primeira foto salva) do produto.

Response 200:
- corpo binario da imagem
- content-type dinamico conforme arquivo salvo (ex: image/jpeg, image/png)

Response 404:
- quando produto nao existe ou nao possui foto

### GET /products/{id}/photos

Lista todas as fotos do produto em formato de galeria (metadados + URL).

Response 200:

```json
[
  {
    "id": 10,
    "contentType": "image/jpeg",
    "url": "/products/1/photos/10"
  },
  {
    "id": 11,
    "contentType": "image/png",
    "url": "/products/1/photos/11"
  }
]
```

### GET /products/{id}/photos/{photoId}

Retorna uma foto especifica do produto.

Response 200:
- corpo binario da imagem
- content-type dinamico conforme arquivo salvo (ex: image/jpeg, image/png)

Response 404:
- quando produto ou foto nao existe

---

## Stores

### GET /stores

Lista lojas.

Response 200:

```json
[
  {
    "id": 1,
    "name": "Minha Loja",
    "description": "Loja de roupas",
    "email": "loja@email.com",
    "phone": "11999999999",
    "document": "12345678000199",
    "documentType": "CNPJ"
  }
]
```

### GET /stores/{id}

Busca loja por id.

### POST /stores

Cria loja.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Observacao: o dono (`owner`) e obtido do usuario autenticado no token.

Request body:

```json
{
  "name": "Minha Loja",
  "description": "Loja de roupas",
  "email": "loja@email.com",
  "phone": "11999999999",
  "document": "12345678000199",
  "documentType": "CNPJ"
}
```

Response 200: sem corpo.

### PUT /stores/{id}

Atualiza loja.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Request body:

```json
{
  "name": "Minha Loja Atualizada",
  "description": "Loja de roupas femininas",
  "email": "novo@email.com",
  "phone": "11888888888",
  "document": "12345678000199",
  "documentType": "CNPJ"
}
```

Response 200:

```json
{
  "id": 1,
  "name": "Minha Loja Atualizada",
  "description": "Loja de roupas femininas",
  "email": "novo@email.com",
  "phone": "11888888888",
  "document": "12345678000199",
  "documentType": "CNPJ"
}
```

### DELETE /stores/{id}

Remove loja.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Response 204: sem corpo.

### POST /stores/{id}/photo

Adiciona uma ou mais fotos a loja.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Content-Type:
- `multipart/form-data`

Form-data:
- `files` (File, repetir o mesmo campo para enviar mais de um arquivo)

Response 200:
- retorna a loja atualizada (ResponseStore)

### PUT /stores/{id}/photo

Substitui todas as fotos atuais da loja pelas novas enviadas.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Content-Type:
- `multipart/form-data`

Form-data:
- `files` (File, repetir o mesmo campo para enviar mais de um arquivo)

Response 200:
- retorna a loja atualizada (ResponseStore)

### GET /stores/{id}/photo

Baixa/exibe apenas a foto de capa (primeira foto salva) da loja.

Response 200:
- corpo binario da imagem
- content-type dinamico conforme arquivo salvo (ex: image/jpeg, image/png)

Response 404:
- quando loja nao existe ou nao possui foto

---

## UserRole

Valores aceitos no backend:
- `admin`
- `user`
- `seller`
- `custumer` (nome do enum atual no codigo)

---

## Status HTTP comuns

- `200 OK`
- `204 No Content`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `415 Unsupported Media Type`
- `500 Internal Server Error`
