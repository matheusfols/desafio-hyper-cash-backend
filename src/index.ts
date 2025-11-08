import { Hono } from 'hono'
import { cors } from 'hono/cors'
import usersRouter from './modules/users/routes/users.routes';


// Criação da aplicação Hono
const app = new Hono()

// Middlewares globais
app.use('/*', cors());

// Rota de health check
app.get('/', (c) => {
  return c.json({ 
    status: 'ok', 
    message: 'API User Management rodando!' 
  });
});

// Usando as rotas de usuários
app.route('/api/users', usersRouter)

const port = process.env.PORT || 3001;

console.log(`🚀 Servidor rodando na porta ${port}`);

export default {
  port,
  fetch: app.fetch,
}
