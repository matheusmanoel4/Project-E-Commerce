CREATE TABLE IF NOT EXISTS vendas (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    usuario_id INT NOT NULL,
    produto_id INT NOT NULL,
    valor DOUBLE PRECISION NOT NULL,
    dt_efetuado TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_vendas_usuario FOREIGN KEY (usuario_id) REFERENCES users(id),
    CONSTRAINT fk_vendas_produto FOREIGN KEY (produto_id) REFERENCES products(id)
);