# API Documentation - E-Commerce Backend

## Base URL
```
http://localhost:8080
```

## Endpoints

### 1. Listar Todos os Usuários

**GET** `/users`

Retorna uma lista com todos os usuários cadastrados.
Para buscar apenas um usuario, adicione /{id} na frente da url

**Request:**
```
GET http://localhost:8080/users
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "João",
    "last_name": "Silva",
    "email": "joao@email.com",
    "password": "senha123",
    "role": "admin",
    "created_at": "2026-02-17T10:30:00"
  },
  {
    "id": 2,
    "name": "Maria",
    "last_name": "Santos",
    "email": "maria@email.com",
    "password": "senha456",
    "role": "customer",
    "created_at": "2026-02-17T11:15:00"
  }
]
```

---

### 2. Criar Usuário

**POST** `/users`

Cria um novo usuário no sistema.

**Request:**
```
POST http://localhost:8080/users
Content-Type: application/json
```

**Body:**
```json
{
  "name": "João",
  "last_name": "Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "role": "admin"
}
```

**Campos obrigatórios:**
- `name` (string): Nome do usuário
- `last_name` (string): Sobrenome do usuário
- `email` (string): Email único do usuário
- `password` (string): Senha do usuário
- `role` (string): Papel do usuário. Valores permitidos: `admin`, `user`, `customer`, `seller`

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "João",
  "last_name": "Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "role": "admin",
  "created_at": "2026-02-17T10:30:00"
}
```

**Possíveis erros:**
- `400 Bad Request`: Dados inválidos ou campos obrigatórios faltando
- `500 Internal Server Error`: Email duplicado ou violação de constraint

---

### 3. Atualizar Usuário

**PUT** `/users/{id}`

Atualiza os dados de um usuário existente.

**Request:**
```
PUT http://localhost:8080/users/1
Content-Type: application/json
```

**Body:**
```json
{
  "name": "João Atualizado",
  "last_name": "Silva",
  "email": "joao.novo@email.com",
  "password": "nova_senha",
  "role": "seller"
}
```

**Parâmetros:**
- `id` (path): ID do usuário a ser atualizado

**Campos:**
Todos os campos são opcionais. Apenas os campos enviados serão atualizados.

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "João Atualizado",
  "last_name": "Silva",
  "email": "joao.novo@email.com",
  "password": "nova_senha",
  "role": "seller",
  "created_at": "2026-02-17T10:30:00"
}
```

**Possíveis erros:**
- `400 Bad Request`: Dados inválidos
- `404 Not Found`: Usuário não encontrado
- `500 Internal Server Error`: Email duplicado ou violação de constraint

---

### 4. Deletar Usuário

**DELETE** `/users/{id}`

Remove um usuário do sistema.

**Request:**
```
DELETE http://localhost:8080/users/1
```

**Parâmetros:**
- `id` (path): ID do usuário a ser deletado

**Response:** `204 No Content`

Retorna sem corpo na resposta quando a exclusão é bem-sucedida.

**Possíveis erros:**
- `404 Not Found`: Usuário não encontrado
- `500 Internal Server Error`: Erro ao deletar

---

## Estrutura do Objeto User

```json
{
  "id": 1,
  "name": "string",
  "last_name": "string",
  "email": "string",
  "password": "string",
  "role": "string",
  "created_at": "string (ISO 8601 datetime)"
}
```

## Valores Permitidos para Role

- `admin`: Administrador do sistema
- `user`: Usuário padrão
- `customer`: Cliente
- `seller`: Vendedor

## Códigos de Status HTTP

- `200 OK`: Requisição bem-sucedida
- `204 No Content`: Requisição bem-sucedida sem retorno de dados
- `400 Bad Request`: Dados inválidos ou campos obrigatórios faltando
- `404 Not Found`: Recurso não encontrado
- `415 Unsupported Media Type`: Header Content-Type não configurado corretamente
- `500 Internal Server Error`: Erro interno do servidor

## Notas Importantes

1. O campo `id` é gerado automaticamente pelo banco de dados
2. O campo `created_at` é preenchido automaticamente na criação do usuário
3. O campo `email` deve ser único no sistema
4. Todas as requisições POST e PUT devem incluir o header `Content-Type: application/json`
5. O campo `role` deve conter um dos valores permitidos, caso contrário retornará erro 500
