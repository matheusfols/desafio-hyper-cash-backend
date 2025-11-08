import bcrypt from "bcryptjs";
import { CreateUserInput, upsertUserDBSchema, User } from "../../../db/schemas/users.schema";
import { PaginationParams } from "../../../types/pagination";
import { UserRepository } from "../repositories/user.repository";

/**
 * Serviço para operações relacionadas a usuários
 */
export class UsersService {
  // Cria um novo usuário
  static async createUser(data: CreateUserInput): Promise<{
    success: boolean;
    id?: number;
    error?: string;
    message?: string;
    details?: Record<string, unknown>;
  }> {
    try {
      // Validação dos dados com Zod
      const validateData = upsertUserDBSchema.parse(data);
      // Validar se o email já existe
      const existEmail = await UserRepository.isEmailTaken(validateData.email);
      if (existEmail) {
        return {
          success: false,
          error: 'Email já cadastrado',
        };
      }

      // Validar se o CNPJ já existe
      const existCNPJ = await UserRepository.isCnpjTaken(validateData.cnpj);
      if (existCNPJ) {
        return {
          success: false,
          error: 'CNPJ já cadastrado',
        };
      }

      // Hash da senha antes de salvar
      const salt = await bcrypt.genSalt(10);
      validateData.password = await bcrypt.hash(validateData.password, salt);

      // Cria o usuário no banco
      const userId = await UserRepository.create(validateData);

      return {
        success: true,
        id: userId,
        message: 'Usuário criado com sucesso',
      };

    } catch (error: any) {

      if(error.errors) {
        // Erro de validação do Zod
        const details: Record<string, unknown> = {};
        error.errors.forEach((err: any) => {
          details[err.path.join('.')] = err.message;
        });

        return {
          success: false,
          error: 'Erro de validação',
          details,
        };
      }

      throw error;
    }
  }

  // Busca usuários com filtros e paginação
  static async findUsers(filters: PaginationParams) {
    const result = await UserRepository.findAllPaginated(filters);

    return result;
  }

  // Busca todos os usuários
  static async findAllUsers() {
    const result = await UserRepository.findAll();
    return result;
  }

  // Busca um usuário por ID
  static async getUserById(id: number): Promise<{
    success: boolean;
    error?: string;
    user?: User;
  }> {
    const user = await UserRepository.findById(id);
    if (!user) {
      return { 
        success: false,
        error: 'Usuário não encontrado' 
      };
    }
    return { 
      success: true,
      user 
    };
  }

  // Atualiza um usuário existente
  static async updateUser(id: number, data: Partial<CreateUserInput>): Promise<{
    success: boolean;
    error?: string;
    message?: string;
  }> {
    // Verifica se o usuário existe
    const user = await UserRepository.findById(id);

    const validateData = upsertUserDBSchema.parse(data);

    if (!user) {
      return { 
        success: false,
        error: 'Usuário não encontrado' 
      };
    }

    // Hash da nova senha antes de atualizar
    if (validateData.password) {
      const salt = await bcrypt.genSalt(10);
      validateData.password = await bcrypt.hash(validateData.password, salt);
    }

    const updated = await UserRepository.update(id, validateData);
    if (!updated) {
      return { 
        success: false,
        error: 'Falha ao atualizar usuário' 
      };
    }
    return { 
      success: true,
      message: 'Usuário atualizado com sucesso'
    };
  }

  // Deleta um usuário por ID
  static async deleteUser(id: number): Promise<{
    success: boolean;
    error?: string;
    message?: string;
  }> {
    // Verifica se o usuário existe
    const user = await UserRepository.findById(id);
    if (!user) {
      return { 
        success: false,
        error: 'Usuário não encontrado' 
      };
    }

    const deleted = await UserRepository.delete(id);
    if (!deleted) {
      return { 
        success: false,
        error: 'Falha ao deletar usuário' 
      };
    }
    return { 
      success: true,
      message: 'Usuário deletado com sucesso' 
    };
  }
}