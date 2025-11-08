import { Context } from "hono";
import { UsersService } from "../services/users.service";

/**
 * Controlador para rotas relacionadas a usuários
 */
export class UsersController {

  // Cria um novo usuário
  static async createUser(c: Context) {
    try {
      const data = await c.req.json();

      const result = await UsersService.createUser(data);

      if (result.success) {
        return c.json({ 
          id: result.id 
        }, 201);
      } else {
        return c.json({ 
          ...result
        }, 400);
      }
    } catch (error) {
      return c.json({ 
        success: false, 
        error: 'Erro interno do servidor' 
      }, 500);
    }
  }

  // Busca todos os usuários com filtros opcionais
  static async findUsers(c: Context) {
     try {
      // Extrai query params
      const page = parseInt(c.req.query('page') || '1');
      const limit = parseInt(c.req.query('limit') || '10');
      const sortBy = c.req.query('sortBy') || 'created_at';
      const sortOrder = c.req.query('sortOrder') as 'asc' | 'desc' || 'desc';
      const search = c.req.query('search') || '';

      const result = await UsersService.findUsers({
        page,
        limit,
        sortBy,
        sortOrder,
        search
      });
      
      return c.json(result);
    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      return c.json({ error: 'Erro no servidor' }, 500);
    }
  }

  // Busca um usuário por ID
  static async getUserById(c: Context) {
    try {
      const id = Number(c.req.param('id'));
      const result = await UsersService.getUserById(id);

      if (result.success) {
        return c.json({ 
          user: result.user 
        }, 200);
      } else {
        return c.json({ 
          ...result 
        }, 404);
      }
    } catch (error) {
      return c.json({ 
        success: false, 
        error: 'Erro interno do servidor' 
      }, 500);
    }
  }

  // Atualiza um usuário existente
  static async updateUser(c: Context) {
    try {
      const id = Number(c.req.param('id'));
      const data = await c.req.json();

      const result = await UsersService.updateUser(id, data);

      if (result.success) {
        return c.json({ 
          message: result.message 
        }, 200);
      } else {
        return c.json({ 
          ...result 
        }, 400);
      }
    } catch (error) {
      return c.json({ 
        success: false, 
        error: 'Erro interno do servidor' 
      }, 500);  
    }
  }

  // Deleta um usuário por ID
  static async deleteUser(c: Context) {
    try {
      const id = Number(c.req.param('id'));
      const result = await UsersService.deleteUser(id);

      if (result.success) {
        return c.json({ 
          message: result.message 
        }, 200);
      } else {
        return c.json({ 
          ...result 
        }, 400);
      }
    }
    catch (error) {
      return c.json({ 
        success: false, 
        error: 'Erro interno do servidor' 
      }, 500);  
    }
  }
}