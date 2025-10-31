# Setup do Monorepo CRUD Usuários

## Estrutura do Projeto

```
crud-usuarios/
├── packages/
│   ├── frontend/          # Aplicação Angular 20+
│   ├── backend/           # API NestJS
│   └── libs/
│       └── shared-types/  # Tipos compartilhados
├── dist/                  # Build output
├── node_modules/
├── nx.json               # Configuração Nx
├── tsconfig.base.json    # TypeScript base config
├── pnpm-workspace.yaml   # PNPM workspace config
└── package.json          # Scripts e dependências
```

## Tecnologias Utilizadas

- **Monorepo:** Nx (package-based)
- **Package Manager:** pnpm
- **Frontend:** Angular 20+ com Material Design
- **Backend:** NestJS com TypeORM
- **Database:** PostgreSQL 18+ (via Docker)
- **Testing:** Jest + Playwright
- **TypeScript:** Strict mode habilitado
- **Linting:** ESLint + Prettier

## Comandos Disponíveis

### Desenvolvimento
```bash
pnpm start:frontend    # Inicia o frontend
pnpm start:backend     # Inicia o backend
pnpm start            # Inicia todos os projetos
```

### Build
```bash
pnpm build            # Build de todos os projetos
pnpm nx build frontend # Build específico do frontend
pnpm nx build backend  # Build específico do backend
```

### Testes
```bash
pnpm test             # Executa todos os testes
pnpm test:coverage    # Testes com cobertura
pnpm e2e              # Testes E2E
```

### Qualidade de Código
```bash
pnpm lint             # Verifica linting
pnpm format           # Formata código
pnpm format:check     # Verifica formatação
```

### Utilitários
```bash
pnpm graph            # Visualiza dependências
pnpm clean            # Limpa arquivos temporários
pnpm affected:test    # Testa apenas projetos afetados
```

## Configuração TypeScript

O projeto utiliza TypeScript em modo estrito com as seguintes configurações:

- `strict: true` - Habilita todas as verificações estritas
- `noImplicitAny: true` - Proíbe uso de `any` implícito
- `strictNullChecks: true` - Verificação rigorosa de null/undefined
- `noUnusedLocals: true` - Detecta variáveis não utilizadas
- `noUnusedParameters: true` - Detecta parâmetros não utilizados
- Target: ES2022
- Cobertura mínima de testes: 90%

## Arquitetura

### Frontend (Angular)
- Standalone components
- ChangeDetection.OnPush por padrão
- Formulários reativos
- Angular Material para UI

### Backend (NestJS)
- Arquitetura hexagonal
- TypeORM para persistência
- Swagger para documentação da API
- Validação com class-validator

### Princípios Aplicados
- **TDD** - Test-Driven Development
- **Imutabilidade** - Objetos readonly e Object.freeze()
- **DI** - Dependency Injection
- **SOLID** - Princípios de design

## Próximos Passos

1. Configurar Docker Compose para PostgreSQL
2. Implementar entidades base com TypeORM
3. Criar módulos de autenticação
4. Configurar CI/CD com GitHub Actions