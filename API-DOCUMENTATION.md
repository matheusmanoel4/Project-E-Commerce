# API Documentation - E-Commerce Backend

## Base URL

http://localhost:8080

## Autenticacao e autorizacao

- Login gera um JWT em `/auth/login`.
- Endpoints protegidos exigem header `Authorization: Bearer <token>`.
- O usuario autenticado no token eh usado automaticamente para operacoes como: criar loja (owner), criar produto (seller), etc.

Regras atuais:
- `GET /users` e `GET /users/{id}`: publico
- `POST/PUT/DELETE /users`: publico
- `GET /products`, `GET /products/{id}`, `GET /products/name/{name}`: publico
- `GET /products/{id}/photo`: publico
- `GET /products/{id}/photos`: publico
- `GET /products/{id}/photos/{photoId}`: publico
- `POST/PUT/DELETE /products`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token (produto vinculado a loja do usuario)
- `POST /products/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token
- `PUT /products/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token
- `GET /categories`: publico
- `GET /categories/{id}`: publico
- `POST/PUT/DELETE /categories`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token
- `GET /stores`, `GET /stores/{id}`: publico
- `GET /stores/{id}/products`: publico (lista produtos da loja)
- `GET /stores/my`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token (retorna loja do usuario autenticado)
- `GET /stores/{id}/photo`: publico
- `POST /stores`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token (owner vinculado ao usuario autenticado)
- `PUT/DELETE /stores`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token
- `POST /stores/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token
- `PUT /stores/{id}/photo`: requer `ROLE_SELLER` ou `ROLE_ADMIN` + Bearer token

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

Produtos sao itens criados por vendedores (dono de loja). Cada produto pertence a uma loja especifica.

### GET /products

Lista todos os produtos (publico).

Response 200:

```json
[
  {
    "id": 1,
    "name": "Camisa",
    "description": "Camisa preta",
    "price": 89.9,
    "category_id": 1,
    "stock": 10,
    "photo_url": "/products/1/photo"
  }
]
```

Observacao:
- `category_id` referencia a tabela `categories`
- a categoria precisa existir antes da criacao/atualizacao do produto
- `photo_url` aponta para a foto de capa do produto e pode ser usado direto no front

### GET /products/{id}

Busca produto por id (publico).

Response 200:

```json
{
  "id": 1,
  "name": "Camisa",
  "description": "Camisa preta",
  "price": 89.9,
  "category_id": 1,
  "stock": 10,
  "photo_url": "/products/1/photo"
}
```

### GET /products/name/{name}

Busca produtos por nome (contains, case-insensitive) (publico).

Exemplo:
- `GET /products/name/cam`

Response 200:

```json
[
  {
    "id": 1,
    "name": "Camisa",
    "description": "Camisa preta",
    "price": 89.9,
    "category_id": 1,
    "stock": 10,
    "photo_url": "/products/1/photo"
  }
]
```

Observacao:
- `photo_url` aponta para a foto de capa do produto
- o front pode usar essa URL para exibir a imagem diretamente ou em uma galeria

### POST /products

Cria produto vinculado a loja do usuario autenticado.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Autenticacao:
- requer header `Authorization: Bearer <token>` valido
- o produto sera vinculado automaticamente a loja do usuario autenticado
- usuario deve ter uma loja criada previamente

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

Possiveis erros:
- `401 Unauthorized`: token invalido ou expirado
- `403 Forbidden`: usuario nao tem permissao ou nao possui loja vinculada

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
  "stock": 5,
  "photo_url": "/products/1/photo"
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

## Categories

Categorias sao usadas como tabela de apoio para os produtos.

### GET /categories

Lista todas as categorias.

Response 200:

```json
[
  {
    "id": 1,
    "description": "Camisetas",
    "active": true,
    "createdAt": "2026-04-30T10:15:30",
    "updatedAt": "2026-04-30T10:15:30"
  }
]
```

### GET /categories/{id}

Busca categoria por id.

Response 200:

```json
{
  "id": 1,
  "description": "Camisetas",
  "active": true,
  "createdAt": "2026-04-30T10:15:30",
  "updatedAt": "2026-04-30T10:15:30"
}
```

Response 404:
- quando a categoria nao existir

### POST /categories

Cria categoria.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Request body:

```json
{
  "description": "Camisetas",
  "active": true
}
```

Response 200:

```json
{
  "id": 1,
  "description": "Camisetas",
  "active": true,
  "createdAt": "2026-04-30T10:15:30",
  "updatedAt": "2026-04-30T10:15:30"
}
```

### PUT /categories/{id}

Atualiza categoria.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Request body:

```json
{
  "description": "Camisetas Masculinas",
  "active": false
}
```

Response 200:

```json
{
  "id": 1,
  "description": "Camisetas Masculinas",
  "active": false,
  "createdAt": "2026-04-30T10:15:30",
  "updatedAt": "2026-04-30T10:20:00"
}
```

### DELETE /categories/{id}

Remove categoria.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Response 204: sem corpo.

Campos da tabela `categories`:
- `id`
- `description`
- `active`
- `created_at`
- `updated_at`

Relacao:
- `products.category_id` referencia `categories.id`

---

## Sales

Vendas sao registradas na tabela `vendas`.

O fluxo atual funciona como um checkout simples: o front envia o `usuario_id` e uma lista de `itens`, e o backend cria as vendas correspondentes para cada produto.

Autenticacao:
- requer JWT valido

Campos da tabela `vendas`:
- `id`
- `usuario_id`
- `produto_id`
- `valor`
- `dt_efetuado`

Relacoes:
- `usuario_id` referencia `users.id`
- `produto_id` referencia `products.id`

### POST /sales/checkout

Cria uma venda para cada unidade informada, reduz o estoque conforme a quantidade e retorna o resumo da operacao.

Request body:

```json
{
  "usuario_id": 1,
  "itens": [
    {
      "produto_id": 2,
      "quantidade": 1
    },
    {
      "produto_id": 5,
      "quantidade": 3
    }
  ]
}
```

Response 200:

```json
{
  "vendas": [
    {
      "id": 20,
      "usuario_id": 1,
      "produto_id": 2,
      "valor": 89.9,
      "dt_efetuado": "2026-04-30T10:15:30"
    },
    {
      "id": 21,
      "usuario_id": 1,
      "produto_id": 5,
      "valor": 129.9,
      "dt_efetuado": "2026-04-30T10:15:30"
    }
  ],
  "total": 219.8
}
```

Possiveis erros:
- `400 Bad Request`: lista vazia, produto sem estoque
- `404 Not Found`: usuario ou produto nao encontrado

Observacao:
- se um item vier com `quantidade: 3`, o backend grava 3 vendas separadas para aquele produto
- isso facilita o envio incremental do carrinho no mesmo JSON

### GET /sales

Lista todas as vendas cadastradas.

### GET /sales/{id}

Busca uma venda por id.

### GET /sales/user/{userId}

Lista as vendas de um usuario especifico.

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

### GET /stores/{id}/products

Lista todos os produtos da loja especificada.

Response 200:

```json
[
  {
    "id": 1,
    "name": "Camisa",
    "description": "Camisa preta",
    "price": 89.9,
    "category_id": 1,
    "stock": 10,
    "photo_url": "/products/1/photo"
  }
]
```

Response 404:
- quando a loja nao existe

Observacao:
- endpoint publico, lista apenas produtos vinculados a loja

### GET /stores/my

Busca a loja do usuario autenticado.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Autenticacao:
- requer header `Authorization: Bearer <token>` valido
- retorna a loja vinculada ao usuario autenticado no token

Request headers:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Response 200:

```json
{
  "id": 1,
  "name": "Minha Loja",
  "description": "Loja de roupas",
  "email": "loja@email.com",
  "phone": "11999999999",
  "document": "12345678000199",
  "documentType": "CNPJ"
}
```

Response 404:
- quando usuario nao possui loja vinculada

Possiveis erros:
- `401 Unauthorized`: token invalido ou expirado
- `403 Forbidden`: usuario nao tem permissao

### POST /stores

Cria loja vinculada ao usuario autenticado.

Acesso: `ROLE_SELLER` ou `ROLE_ADMIN`.

Autenticacao:
- requer header `Authorization: Bearer <token>` valido
- o dono (`owner`) da loja é obtido automaticamente do usuario autenticado no token
- nao precisa enviar `owner_id` no payload

Request headers:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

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

Possiveis erros:
- `401 Unauthorized`: token invalido ou expirado
- `403 Forbidden`: usuario nao tem permissao para criar loja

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
