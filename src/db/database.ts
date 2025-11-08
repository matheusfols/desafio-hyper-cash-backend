import { Database } from 'bun:sqlite';

// Cria uma nova instância do banco de dados SQLite
const db = new Database('users.db', { create: true });

// Cria a tabela de usuários, se não existir
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    cnpj TEXT NOT NULL UNIQUE,
    average_monthly_revenue REAL NOT NULL,
    whatsapp_admin TEXT NOT NULL,
    whatsapp_support TEXT NOT NULL,
    profile_type TEXT NOT NULL,
    product_type TEXT NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Trigger para atualizar updated_at automaticamente
db.run(`
  CREATE TRIGGER IF NOT EXISTS update_users_timestamp 
  AFTER UPDATE ON users
  BEGIN
    UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
  END
`);

export default db;
