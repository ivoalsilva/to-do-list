# To-Do List

Gerenciador de tarefas full stack, com CRUD completo e persistência em PostgreSQL.

🔗 **[Ver demo](https://to-do-list-murex-xi-19.vercel.app/)**

![Tela do aplicativo](docs/screenshot.png)

## Tecnologias

**Front-end**

- TypeScript
- React 19
- Next.js 16 (App Router, Server Components, Server Actions)
- Tailwind CSS 4

**Back-end**

- Node.js
- Server Actions
- SQL puro com `node-postgres`

**Banco de dados**

- PostgreSQL (Supabase)

**Infraestrutura e qualidade**

- Vercel (deploy contínuo)
- Git / GitHub
- ESLint · Prettier

## Decisões técnicas

- **SQL puro em vez de ORM** — as queries são escritas à mão com `node-postgres`,
  para exercitar SQL diretamente. Todos os valores passam por prepared statements
  (`$1`), o que torna SQL injection impossível por construção.

- **Server Actions em vez de rotas de API** — as mutações são funções de servidor
  chamadas direto dos componentes, dispensando a camada de encanamento (endpoint,
  `fetch`, serialização) e mantendo a validação de tipos ponta a ponta.

- **Estado no servidor, não no cliente** — a lista de tarefas não é duplicada em
  `useState`. O banco é a única fonte de verdade, o que elimina a divergência entre
  o que está gravado e o que aparece na tela.

## Funcionalidades

- Criar tarefas
- Listar tarefas, ordenadas da mais recente para a mais antiga
- Marcar e desmarcar como concluída
- Excluir tarefas
- Estado vazio orientando o primeiro uso

## Rodando localmente

Pré-requisitos: Node.js 18+ e um banco PostgreSQL.

**1. Clone e instale as dependências**

```bash
git clone https://github.com/ivoalsilva/to-do-list.git
cd to-do-list
npm install
```

**2. Configure a variável de ambiente**

Crie um arquivo `.env.local` na raiz:

```
DATABASE_URL=postgresql://usuario:senha@host:porta/banco
```

**3. Crie a tabela**

```sql
CREATE TABLE tasks (
  id         SERIAL      PRIMARY KEY,
  title      TEXT        NOT NULL,
  completed  BOOLEAN     NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**4. Inicie o servidor**

```bash
npm run dev
```

Acesse `http://localhost:3000`.
