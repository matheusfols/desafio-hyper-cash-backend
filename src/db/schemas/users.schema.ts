import { z } from "zod";
import { isValidCNPJ, isValidEmail, isValidBrazilianPhone, removeNonDigits } from '../../utils/validators';

// Schema de validação para criar usuário
export const createUserSchema = z.object({
  profile_type: z.enum(['client', 'admin']),
  product_type: z.enum(['infoproduto', 'dropshipping', 'ecommerce']),
  name: z
    .string()
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome muito longo'),
  
  email: z
    .string()
    .refine(isValidEmail, 'Email inválido')
    .toLowerCase()
    .trim(),
  
  cnpj: z
    .string()
    .transform(removeNonDigits) // Remove formatação
    .refine(isValidCNPJ, 'CNPJ inválido'),

  average_monthly_revenue: z
    .number()
    .positive('Faturamento deve ser positivo')
    .or(z.string().transform(val => parseFloat(val))), // Aceita string e converte
  
  whatsapp_admin: z
    .string()
    .transform(removeNonDigits) // Remove formatação
    .refine(isValidBrazilianPhone, 'WhatsApp (Admin) inválido. Use formato: 5511999999999'),

  whatsapp_support: z
    .string()
    .transform(removeNonDigits) // Remove formatação
    .refine(isValidBrazilianPhone, 'WhatsApp (Suporte) inválido. Use formato: 5511999999999'),

  password: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .regex(/[a-z]/, 'Senha deve conter pelo menos 1 letra minúscula')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos 1 letra maiúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos 1 número')
    .regex(/[^a-zA-Z0-9]/, 'Senha deve conter pelo menos 1 caractere especial'),

  confirmPassword: z
    .string()
})
.refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

// Schema para salvar no banco (sem confirmPassword)
export const upsertUserDBSchema = createUserSchema.omit({ 
  confirmPassword: true 
});

// TypeScript infere o tipo automaticamente!
export type CreateUserDB = z.infer<typeof upsertUserDBSchema>;

// Schema para retornar usuário (sem senha)
export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  cnpj: z.string(),
  average_monthly_revenue: z.number(),
  whatsapp_admin: z.string(),
  whatsapp_support: z.string(),
  profile_type: z.enum(['client', 'admin']),
  product_type: z.enum(['infoproduto', 'dropshipping', 'ecommerce']),
  created_at: z.string(),
  updated_at: z.string()
});

export type User = z.infer<typeof userSchema>;