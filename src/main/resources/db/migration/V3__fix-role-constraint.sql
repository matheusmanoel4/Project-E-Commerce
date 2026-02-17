-- Remove a constraint existente se houver
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;

-- Adiciona uma constraint CHECK que permite os valores comuns de role
ALTER TABLE users ADD CONSTRAINT users_role_check 
    CHECK (role IN ('admin', 'user', 'customer', 'seller'));
