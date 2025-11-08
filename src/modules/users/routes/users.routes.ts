import { Hono } from 'hono';
import { apiKeyMiddleware } from '../../../middlewares/apikey.middleware';
import { UsersController } from '../controllers/users.controller';


const usersRouter = new Hono();

// Aplicando o middleware de API Key a todas as rotas deste roteador
usersRouter.use('/*', apiKeyMiddleware);

// Rota para criar um novo usuário
usersRouter.post('/', UsersController.createUser);

// Rota para buscar usuários com filtros opcionais
usersRouter.get('/', UsersController.findUsers);

// Rota para buscar um usuário por ID
usersRouter.get('/:id', UsersController.getUserById);

// Rota para atualizar um usuário existente
usersRouter.put('/:id', UsersController.updateUser);

// Rota para deletar um usuário por ID
usersRouter.delete('/:id', UsersController.deleteUser);

export default usersRouter;