CREATE TABLE IF NOT EXISTS product_photos (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id INT NOT NULL,
    image BYTEA NOT NULL,
    imagecontenttype TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_product_photo_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS store_photos (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    store_id INT NOT NULL,
    image BYTEA NOT NULL,
    imagecontenttype TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_store_photo_store FOREIGN KEY (store_id) REFERENCES store(id) ON DELETE CASCADE
);
