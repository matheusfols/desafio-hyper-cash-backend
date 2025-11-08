# Hyper Cash - Backend

API REST para gerenciamento de usuários construída com Hono e Bun.

## Tecnologias

- **Hono** - Framework web rápido e leve
- **Bun** - Runtime JavaScript ultra-rápido
- **SQLite** - Banco de dados
- **Zod** - Validação de schemas
- **bcryptjs** - Hash de senhas

## Instalando

Primeiro, certifique-se de ter o Bun instalado. Se não tiver, instale com:

```bash
curl -fsSL https://bun.sh/install | bash
```

Depois, instale as dependências do projeto:

```bash
bun install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto com a seguinte variável:

```env
API_KEY="sua-chave-api-aqui"
```

Você pode gerar uma chave aleatória com:

```bash
openssl rand -base64 32
```

## Rodando o projeto

### Modo de desenvolvimento

```bash
bun run dev
```

O servidor vai iniciar na porta **3001** por padrão com hot reload ativado. Você vai ver a mensagem:

```
🚀 Servidor rodando na porta 3001
```

Para testar se está funcionando, acesse: http://localhost:3001

### Build para produção

```bash
bun run build
```

Isso vai compilar o projeto TypeScript para a pasta `dist/`.

### Rodar em produção

Depois de fazer o build, rode:

```bash
bun start
```

## Endpoints

### Health Check
```
GET /
```

### Usuários

Todos os endpoints de usuários exigem o header `x-api-key` com a chave configurada no `.env`.

**Criar usuário**
```
POST /api/users
```

**Listar usuários** (com paginação e busca)
```
GET /api/users?page=1&limit=10&search=termo
```

**Buscar usuário por ID**
```
GET /api/users/:id
```

**Atualizar usuário**
```
PUT /api/users/:id
```

**Deletar usuário**
```
DELETE /api/users/:id
```

## Estrutura do Projeto

```
src/
├── index.ts              # Configuração do servidor
├── db/
│   ├── database.ts       # Inicialização do banco
│   └── schemas/          # Schemas de validação
├── modules/
│   └── users/            # Módulo de usuários
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       └── routes/
├── middlewares/          # Middlewares (API key, etc)
├── types/                # Tipos TypeScript
└── utils/                # Utilitários
```

## Validações

O sistema valida automaticamente:
- CNPJ válido (com dígitos verificadores)
- E-mail válido
- Senha forte (mínimo 8 caracteres, letras maiúsculas, minúsculas, números e caracteres especiais)
- Telefone brasileiro válido (formato: 55 + DDD + número)

## Banco de Dados

O projeto usa SQLite. O arquivo `users.db` é criado automaticamente na primeira execução.

Para resetar o banco, basta deletar o arquivo `users.db` e reiniciar o servidor.
