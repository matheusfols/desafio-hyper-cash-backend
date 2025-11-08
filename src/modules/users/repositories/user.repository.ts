import db from "../../../db/database";
import { CreateUserDB, User } from "../../../db/schemas/users.schema";
import { PaginationParams, PaginatedResult, normalizePaginationParams } from "../../../types/pagination";

/**
 * Repositório para operações relacionadas a usuários
 */
export class UserRepository {
  /**
   * Cria um novo usuário no banco
   */

  static create(userData: Omit<CreateUserDB, 'confirmPassword'>): number {
    const stmt = db.prepare(`
      INSERT INTO users (
        name,
        email,
        cnpj,
        average_monthly_revenue,
        whatsapp_admin,
        whatsapp_support,
        profile_type,
        product_type,
        password
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      userData.name,
      userData.email,
      userData.cnpj,
      userData.average_monthly_revenue,
      userData.whatsapp_admin,
      userData.whatsapp_support,
      userData.profile_type,
      userData.product_type,
      userData.password
    );

    return result.lastInsertRowid as number;
  }

  /**
   * Busca todos os usuários com paginação e filtros opcionais
   */
  static findAllPaginated(params: PaginationParams): PaginatedResult<User> {
    const { page, limit, sortBy, sortOrder, search } = normalizePaginationParams(params);

    // Calcula offset
    const offset = (page - 1) * limit;

     // Campos permitidos para ordenação
    const allowedSortFields = ['id', 'name', 'email', 'cnpj', 'profile_type', 'product_type', 'created_at', 'updated_at'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    
    // Monta query base
    let whereClause = '';
    let searchParams: string[] = [];
    
    if (search) {
      whereClause = `
        WHERE name LIKE ? 
        OR email LIKE ? 
        OR cnpj LIKE ?
      `;
      const searchPattern = `%${search}%`;
      searchParams = [searchPattern, searchPattern, searchPattern];
    }
    
    // Conta total de registros
    const countQuery = `SELECT COUNT(*) as total FROM users ${whereClause}`;
    const countStmt = db.prepare(countQuery);
    const { total } = (search 
      ? countStmt.get(...searchParams) 
      : countStmt.get()) as { total: number };
    
    // Busca dados paginados
    const dataQuery = `
      SELECT 
        id, name, email, cnpj, average_monthly_revenue,
        whatsapp_admin, whatsapp_support, profile_type, product_type,
        created_at, updated_at
      FROM users
      ${whereClause}
      ORDER BY ${safeSortBy} ${sortOrder}
      LIMIT ? OFFSET ?
    `;
    
    const dataStmt = db.prepare(dataQuery);
    const data = (search
      ? dataStmt.all(...searchParams, limit, offset)
      : dataStmt.all(limit, offset)) as User[];
    
    // Calcula metadados
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;
    
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage,
        hasPrevPage
      }
    };
  }

  /**
   * Busca todos (sem paginação)
   */
  static findAll(): User[] {
    const stmt = db.prepare(`
      SELECT 
        id, name, email, cnpj, average_monthly_revenue,
        whatsapp_admin, whatsapp_support, profile_type, product_type,
        created_at, updated_at
      FROM users 
      ORDER BY created_at DESC
    `);
    
    return stmt.all() as User[];
  }

  /**
   * Busca um usuário por ID
   */
  static findById(id: number): User | null {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    const user = stmt.get(id);
    return user ? (user as User) : null;
  }

  /**
   * Atualiza um usuário existente
   */
  static update(id: number, userData: Partial<CreateUserDB>): boolean {
    const fields = Object.keys(userData)
      .map((key) => `${key} = ?`)
      .join(', ');

    const stmt = db.prepare(`
      UPDATE users SET ${fields} WHERE id = ?
    `);

    const result = stmt.run(...Object.values(userData), id);
    return result.changes > 0;
  }

  /**
   * Deleta um usuário por ID
   */
  static delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM users WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  /**
   * Verifica se um email já está em uso
   */
  static isEmailTaken(email: string): boolean {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM users WHERE email = ?');
    const result = stmt.get(email) as { count: number };
    return result.count > 0 ? true : false;
  }

/**
   * Verifica se um CNPJ já está em uso
   */
  static isCnpjTaken(cnpj: string): boolean {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM users WHERE cnpj = ?');
    const result = stmt.get(cnpj) as { count: number };
    return result.count > 0;
  }
}
    