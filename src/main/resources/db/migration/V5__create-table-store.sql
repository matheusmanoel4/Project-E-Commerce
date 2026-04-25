CREATE TABLE store (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    owner_id INT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    email TEXT,
    phone VARCHAR(20),
    document VARCHAR(20),
    document_type VARCHAR(10) CHECK (document_type IN ('CPF', 'CNPJ')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_store_owner FOREIGN KEY (owner_id) REFERENCES users(id)
);