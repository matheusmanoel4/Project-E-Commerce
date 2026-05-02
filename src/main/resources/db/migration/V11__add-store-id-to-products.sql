-- Add store_id column to products table
ALTER TABLE products ADD COLUMN store_id INTEGER;

-- Add foreign key constraint
ALTER TABLE products ADD CONSTRAINT fk_products_store 
    FOREIGN KEY (store_id) REFERENCES store(id) ON DELETE SET NULL;

-- Create index for better query performance
CREATE INDEX idx_products_store_id ON products(store_id);
