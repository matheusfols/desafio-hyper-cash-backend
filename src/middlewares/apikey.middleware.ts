import {Context, Next } from "hono";
const API_KEY = process.env.API_KEY || '';

/**
 * Middleware para validar a API Key nas requisições
 */
export const apiKeyMiddleware = async (c: Context, next: Next) => {
  try {
    const apiKey = c.req.header('x-api-key');

    if(!apiKey) {
      return c.json({ 
        success: false, 
        error: 'API Key não fornecida',
        message: 'A requisição não possui a chave de API necessária para acesso.'
      }, 401);
    }

    if (apiKey !== API_KEY) {
      return c.json({ 
        success: false, 
        error: 'API Key inválida',
        message: 'A chave de API fornecida é inválida.'
      }, 401);
    }

    await next();

  } catch (error) {
    return c.json({ 
      success: false, 
      error: 'Erro interno',
      message: 'Ocorreu um erro ao processar a requisição.'
    }, 500);
  }
};
