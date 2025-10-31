# Work In Progress (WIP) Board

> Board de gerenciamento de tasks do projeto
> Última atualização: 2024-10-31 05:20:00

## 📊 Resumo

- **Total de Tasks:** 30
- **TODO:** 25 (83%)
- **DOING:** 0 (0%)
- **REVIEW:** 0 (0%)
- **DONE:** 5 (17%)

## 🎯 Sprint Atual

- **Início:** 2024-10-31
- **Fim:** 2024-11-07
- **Progresso:** 17%

---

## 📝 TODO

### [TASK-0003] Configurar projeto NestJS
**Prioridade:** CRÍTICA
**Estimativa:** 3h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar API REST com NestJS, TypeORM e Swagger.

**Critérios de Aceitação:**
- [ ] Criar app NestJS na pasta backend
- [ ] Configurar TypeORM com PostgreSQL
- [ ] Configurar Swagger para documentação
- [ ] Configurar CORS para localhost:4200
- [ ] Configurar porta 8080
- [ ] Estrutura hexagonal (domain, application, infrastructure, adapters)
- [ ] Hot reload funcionando
- [ ] Preparar para futuras migrations
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0001

**Tags:** #backend #nestjs #api #typeorm

---

### [TASK-0004] Configurar libs compartilhadas
**Prioridade:** ALTA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar bibliotecas compartilhadas entre frontend e backend.

**Critérios de Aceitação:**
- [ ] Criar lib para DTOs/Interfaces
- [ ] Criar lib para Validators
- [ ] Criar lib para Enums/Constants
- [ ] Criar lib para Utilities
- [ ] Configurar exports corretos
- [ ] Configurar path aliases (@shared/*)
- [ ] Testes unitários para utilities
- [ ] Documentação das libs
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0001

**Tags:** #shared #libs #monorepo

---

### [TASK-0006] Criar script SQL inicial
**Prioridade:** ALTA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar script SQL base para o banco de dados.

**Critérios de Aceitação:**
- [ ] Criar arquivo infra-local/init-db.sql
- [ ] Criar schema inicial
- [ ] Documentar todas as tabelas
- [ ] Adicionar comentários SQL
- [ ] Preparar para versionamento futuro
- [ ] Índices básicos criados
- [ ] Constraints definidas
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0005

**Tags:** #database #sql #postgres

---

### [TASK-0007] Configurar variáveis de ambiente
**Prioridade:** ALTA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar arquivos de configuração de ambiente.

**Critérios de Aceitação:**
- [ ] Criar .env.example com todas variáveis
- [ ] Criar .env.development
- [ ] Criar .env.test
- [ ] Criar .env.production (template)
- [ ] Configurar dotenv no NestJS
- [ ] Configurar environments no Angular
- [ ] Documentar todas as variáveis
- [ ] Adicionar ao .gitignore
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002, TASK-0003

**Tags:** #config #environment #security

---

### [TASK-0009] Configurar ESLint compartilhado
**Prioridade:** MÉDIA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar ESLint para todo o monorepo.

**Critérios de Aceitação:**
- [ ] Criar .eslintrc.js na raiz
- [ ] Configurar regras TypeScript strict
- [ ] Configurar regras Angular
- [ ] Configurar regras NestJS
- [ ] Proibir uso de any
- [ ] Configurar import order
- [ ] Integrar com Nx
- [ ] Scripts de lint por projeto
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002, TASK-0003

**Tags:** #linting #quality #eslint

---

### [TASK-0010] Configurar Prettier compartilhado
**Prioridade:** MÉDIA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar formatação automática com Prettier.

**Critérios de Aceitação:**
- [ ] Criar .prettierrc na raiz
- [ ] Criar .prettierignore
- [ ] Configurar integração com ESLint
- [ ] Configurar formatação automática
- [ ] Scripts de format por projeto
- [ ] Configurar editor config
- [ ] Documentar configurações
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0009

**Tags:** #formatting #prettier #quality

---

### [TASK-0012] Configurar Husky pre-commit hooks
**Prioridade:** MÉDIA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar Husky para validações pre-commit.

**Critérios de Aceitação:**
- [ ] Instalar e configurar Husky
- [ ] Hook pre-commit para lint
- [ ] Hook pre-commit para format check
- [ ] Hook pre-push para testes
- [ ] Hook commit-msg para conventional commits
- [ ] Configurar lint-staged
- [ ] Documentar hooks
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0009, TASK-0010

**Tags:** #git #hooks #quality

---

### [TASK-0013] Configurar Commitizen
**Prioridade:** BAIXA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar Commitizen para padronizar commits.

**Critérios de Aceitação:**
- [ ] Instalar commitizen
- [ ] Configurar conventional changelog
- [ ] Configurar cz-conventional-changelog
- [ ] Script npm run commit
- [ ] Documentar padrões de commit
- [ ] Exemplos de uso
- [ ] Integrar com Husky
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0012

**Tags:** #git #commits #standards

---

### [TASK-0014] Configurar Jest para testes unitários
**Prioridade:** CRÍTICA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar Jest para frontend e backend.

**Critérios de Aceitação:**
- [ ] Jest configurado no Angular
- [ ] Jest configurado no NestJS
- [ ] Coverage mínimo 90% configurado
- [ ] Reporters configurados
- [ ] Test suites organizados
- [ ] Mocks e stubs configurados
- [ ] Scripts de teste por projeto
- [ ] CI reporter configurado
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002, TASK-0003

**Tags:** #testing #jest #quality

---

### [TASK-0015] Configurar Playwright para E2E
**Prioridade:** ALTA
**Estimativa:** 3h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar Playwright para testes E2E.

**Critérios de Aceitação:**
- [ ] Instalar Playwright
- [ ] Configurar para Angular e NestJS
- [ ] Criar estrutura de page objects
- [ ] Configurar browsers para teste
- [ ] Scripts de E2E no Makefile
- [ ] Relatórios de teste
- [ ] Screenshots em falhas
- [ ] Integração com CI futura
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002, TASK-0003

**Tags:** #testing #e2e #playwright

---

### [TASK-0016] Criar conexão TypeORM com PostgreSQL
**Prioridade:** CRÍTICA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar conexão do NestJS com PostgreSQL via TypeORM.

**Critérios de Aceitação:**
- [ ] Configurar TypeORM module
- [ ] Conexão com banco users
- [ ] Configurar entidades base
- [ ] Configurar repositories
- [ ] Health check da conexão
- [ ] Retry logic para conexão
- [ ] Logging de queries em dev
- [ ] Synchronize: false
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0003, TASK-0005

**Tags:** #backend #database #typeorm

---

### [TASK-0017] Configurar Swagger no NestJS
**Prioridade:** ALTA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar documentação Swagger completa.

**Critérios de Aceitação:**
- [ ] Swagger UI em /api/docs
- [ ] Configurar metadata do projeto
- [ ] Documentar DTOs automaticamente
- [ ] Exemplos de request/response
- [ ] Autenticação futura preparada
- [ ] Tags organizadas por módulo
- [ ] Schemas documentados
- [ ] Export OpenAPI spec
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0003

**Tags:** #backend #documentation #swagger

---

### [TASK-0018] Criar proxy config Angular para backend
**Prioridade:** ALTA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar proxy do Angular para o backend durante desenvolvimento.

**Critérios de Aceitação:**
- [ ] Criar proxy.conf.json
- [ ] Configurar /api/* para localhost:8080
- [ ] WebSocket proxy preparado
- [ ] Logging de proxy requests
- [ ] Configurar no angular.json
- [ ] Documentar uso
- [ ] Headers corretos
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002

**Tags:** #frontend #proxy #development

---

### [TASK-0019] Criar health check endpoints
**Prioridade:** MÉDIA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar endpoints de health check para monitoramento.

**Critérios de Aceitação:**
- [ ] GET /health endpoint
- [ ] GET /health/db para database
- [ ] Status codes apropriados
- [ ] Resposta padronizada
- [ ] Documentar no Swagger
- [ ] Testes unitários
- [ ] Testes E2E
- [ ] Métricas básicas
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0003, TASK-0016

**Tags:** #backend #monitoring #health

---

### [TASK-0020] Criar estrutura base Angular com routing
**Prioridade:** ALTA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar estrutura base do Angular com routing e layout.

**Critérios de Aceitação:**
- [ ] App component standalone
- [ ] Router outlet configurado
- [ ] Lazy loading preparado
- [ ] Layout component base
- [ ] 404 page
- [ ] Home page
- [ ] Guards preparados para auth futura
- [ ] Resolver patterns
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002

**Tags:** #frontend #routing #angular

---

### [TASK-0021] Criar primeiro exemplo de CRUD
**Prioridade:** BAIXA
**Estimativa:** 4h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar CRUD exemplo de usuários para validar stack.

**Critérios de Aceitação:**
- [ ] Entity User no backend
- [ ] Controller com CRUD completo
- [ ] Service com lógica de negócio
- [ ] Repository pattern
- [ ] DTOs compartilhados
- [ ] Frontend com listagem
- [ ] Frontend com formulário
- [ ] Validações funcionando
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0020, TASK-0016

**Tags:** #fullstack #crud #example

---

### [TASK-0022] Configurar CORS no NestJS
**Prioridade:** CRÍTICA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar CORS para permitir requests do Angular.

**Critérios de Aceitação:**
- [ ] CORS habilitado para localhost:4200
- [ ] Methods GET, POST, PUT, DELETE, PATCH
- [ ] Headers permitidos configurados
- [ ] Credentials suportado
- [ ] Origin dinâmico por ambiente
- [ ] Preflight caching
- [ ] Documentado
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0003

**Tags:** #backend #security #cors

---

### [TASK-0023] Criar scripts de desenvolvimento
**Prioridade:** MÉDIA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar scripts npm para facilitar desenvolvimento.

**Critérios de Aceitação:**
- [ ] Script dev:frontend
- [ ] Script dev:backend
- [ ] Script dev:all (paralelo)
- [ ] Script build:all
- [ ] Script test:all
- [ ] Script lint:all
- [ ] Script format:all
- [ ] Documentar scripts
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0008

**Tags:** #devops #scripts #automation

---

### [TASK-0024] Criar README principal
**Prioridade:** BAIXA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar documentação principal do projeto.

**Critérios de Aceitação:**
- [ ] Descrição do projeto
- [ ] Requisitos de sistema
- [ ] Guia de instalação
- [ ] Comandos principais
- [ ] Estrutura do projeto
- [ ] Convenções de código
- [ ] Guia de contribuição
- [ ] Licença

**Dependências:** TASK-0023

**Tags:** #documentation #readme

---

### [TASK-0025] Configurar path aliases
**Prioridade:** MÉDIA
**Estimativa:** 1h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Configurar path aliases para imports limpos.

**Critérios de Aceitação:**
- [ ] @frontend/* para frontend
- [ ] @backend/* para backend
- [ ] @shared/* para libs
- [ ] Configurar no TypeScript
- [ ] Configurar no Jest
- [ ] Configurar no bundler
- [ ] Documentar uso
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0011

**Tags:** #typescript #imports #config

---

### [TASK-0026] Criar CI/CD workflow template
**Prioridade:** BAIXA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar template de CI/CD para uso futuro (não ativar).

**Critérios de Aceitação:**
- [ ] Template GitHub Actions
- [ ] Steps de lint
- [ ] Steps de test
- [ ] Steps de build
- [ ] Cache de dependências
- [ ] Matrix strategy
- [ ] Artifacts upload
- [ ] Comentado (não ativo)

**Dependências:** Nenhuma

**Tags:** #cicd #github #future

---

### [TASK-0027] Configurar Redis para cache futuro
**Prioridade:** BAIXA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Preparar configuração Redis para cache distribuído futuro.

**Critérios de Aceitação:**
- [ ] Adicionar Redis no docker-compose
- [ ] Configurar porta 6379
- [ ] Volume para persistência
- [ ] Cliente Redis no NestJS (desabilitado)
- [ ] Cache module preparado
- [ ] TTL configurável
- [ ] Health check
- [ ] Documentado mas não ativo

**Dependências:** TASK-0005

**Tags:** #cache #redis #future

---

### [TASK-0028] Criar error handling global
**Prioridade:** ALTA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Implementar tratamento de erros global.

**Critérios de Aceitação:**
- [ ] Exception filter NestJS
- [ ] Error interceptor Angular
- [ ] Logs estruturados
- [ ] Mensagens user-friendly
- [ ] Stack trace em dev apenas
- [ ] Error codes padronizados
- [ ] Retry logic onde aplicável
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0002, TASK-0003

**Tags:** #error-handling #backend #frontend

---

### [TASK-0029] Configurar logging estruturado
**Prioridade:** MÉDIA
**Estimativa:** 2h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Implementar sistema de logging estruturado.

**Critérios de Aceitação:**
- [ ] Winston ou Pino no NestJS
- [ ] Log levels configuráveis
- [ ] Correlation IDs
- [ ] Request/Response logging
- [ ] Performance logging
- [ ] Log rotation preparado
- [ ] Console logger no Angular
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0003

**Tags:** #logging #monitoring #backend

---

### [TASK-0030] Criar testes de integração base
**Prioridade:** ALTA
**Estimativa:** 3h
**Responsável:** @agente-coder
**Criada em:** 2024-10-31 00:15

**Descrição:**
Criar suite de testes de integração inicial.

**Critérios de Aceitação:**
- [ ] Testes de integração backend
- [ ] Testes de integração frontend
- [ ] Test database configurado
- [ ] Fixtures e factories
- [ ] Setup e teardown
- [ ] Testes de API completos
- [ ] Testes de componentes Angular
- [ ] Relatórios de cobertura
- [ ] Cobertura de testes ≥ 90%

**Dependências:** TASK-0014, TASK-0015

**Tags:** #testing #integration #quality

---

## 🔄 DOING

*Nenhuma task em desenvolvimento*

---

## 👀 REVIEW

*Nenhuma task em revisão*

---

## ✅ DONE

### [TASK-0002] Configurar projeto Angular 20+ ✓
**Prioridade:** CRÍTICA
**Estimativa:** 3h
**Tempo Real:** 45min (implementação) + 3h (correções R1) + 2h (correções R2) = 5h45min
**Responsável:** @agente-coder
**Iniciada em:** 2024-10-31 01:00
**Concluída em:** 2024-10-31 05:15
**Lead Time:** 4h 15min

**Iterações de Review:**
- Review #1 (2024-10-31 01:50): REPROVADO - Score 88%
- Review #2 (2024-10-31 03:45): REPROVADO - Score 68%
- Review #3 (2024-10-31 05:15): ✅ **APROVADO - Score 100%**

**Resultado Final:**
- ✅ Testes: 135/135 passando (100%)
- ✅ Cobertura: 100% (Statements, Branches, Functions, Lines)
- ✅ TypeScript: Zero erros (strict mode)
- ✅ Build: Sucesso (462.95 kB → 105.34 kB comprimido)
- ✅ Arquitetura Hexagonal: 100% implementada
- ✅ Imutabilidade: Object.freeze aplicado corretamente
- ✅ TDD: Todos os testes seguindo padrão AAA + F.I.R.S.T

**Destaques:**
- Solução elegante para Object.freeze em hierarquia de classes
- 135 testes abrangentes cobrindo happy paths, edge cases e error handling
- Arquitetura hexagonal completa (domain, application, infrastructure)
- Padrões de imutabilidade com readonly, const e Object.freeze
- Zero uso de `any` - TypeScript strict 100%

**Descrição:**
Aplicação Angular 20+ com configurações standalone e Angular Material Design.

**Critérios de Aceitação:**
- ✅ App Angular 20+ na pasta frontend
- ✅ Standalone components configurados
- ✅ Angular Material instalado e configurado
- ✅ Prefixo "app-" para componentes
- ✅ Proxy para backend (porta 8080) configurado
- ✅ Ambiente de desenvolvimento configurado
- ✅ Estrutura hexagonal no frontend
- ✅ Hot reload funcionando
- ✅ Cobertura de testes ≥ 90% (atingido 100%)

**Dependências:** TASK-0001 ✓

**Tags:** #frontend #angular #material #done

**Review Final:** `crud-usuarios/docs/REVIEW-TASK-0002-R3.md`

---

### [TASK-0001] Setup inicial do monorepo com Nx e pnpm ✓
**Concluído:** 2024-10-31 00:35
**Lead Time:** 20 minutos
**Score:** 100%

**Descrição:**
Criada estrutura base do monorepo com Nx (package-based) e pnpm.

**Critérios Atendidos:**
- ✅ Nx CLI instalado
- ✅ Workspace Nx criado com estrutura package-based
- ✅ pnpm configurado como package manager
- ✅ Estrutura de pastas criada
- ✅ nx.json configurado
- ✅ package.json raiz com workspaces
- ✅ Projetos Angular e NestJS criados
- ✅ Biblioteca shared-types criada
- ✅ Testes passando (100% cobertura na lib)

---

### [TASK-0011] Configurar TypeScript base ✓
**Concluído:** 2024-10-31 00:37
**Lead Time:** 2 minutos
**Score:** 100%

**Descrição:**
TypeScript configurado com strict mode para o monorepo.

**Critérios Atendidos:**
- ✅ tsconfig.json base configurado
- ✅ Strict mode habilitado
- ✅ noImplicitAny e outras flags strict
- ✅ Path aliases configurados
- ✅ Source maps habilitados
- ✅ Decorators habilitados
- ✅ Target ES2022 configurado

---

### [TASK-0005] Configurar Docker Compose para PostgreSQL ✓
**Concluído:** 2024-10-31 00:40
**Lead Time:** 3 minutos
**Score:** 100%

**Descrição:**
Docker Compose configurado com PostgreSQL 18-alpha.

**Critérios Atendidos:**
- ✅ docker-compose.yml criado
- ✅ PostgreSQL 18-alpha3-alpine configurado
- ✅ Porta 5432 exposta (padrão)
- ✅ Volume configurado para persistência
- ✅ Health check configurado
- ✅ PgAdmin incluído
- ✅ Script init.sql criado
- ✅ .env.example com todas variáveis

---

### [TASK-0008] Criar Makefile principal ✓
**Concluído:** 2024-10-31 00:43
**Lead Time:** 3 minutos
**Score:** 100%

**Descrição:**
Makefile completo com todos comandos do projeto.

**Critérios Atendidos:**
- ✅ Comando make start
- ✅ Comando make stop (docker-down)
- ✅ Comando make reset-db (docker-clean)
- ✅ Comando make install
- ✅ Comando make test
- ✅ Comando make lint
- ✅ Comando make build
- ✅ Comando make logs
- ✅ Help command com documentação
- ✅ Comandos extras para desenvolvimento

---

## 📈 Métricas

### Velocity
- Esta semana: 5 tasks
- Média: 1 task/hora
- Trend: ⬆️

### Lead Time
- Médio: 56 minutos
- Mínimo: 2 minutos
- Máximo: 4h 15min

### Qualidade
- Cobertura Média: 100%
- Taxa de Retrabalho: 40% (2 de 5 tasks necessitaram correções)
- Reviews Aprovados: 100% (após correções)
- Taxa de Aprovação no Primeiro Review: 80%

---

## 📅 Histórico

### 2024-10-31
- 📝 30 tasks criadas para setup do monorepo crud-usuarios
- 🚀 Sprint iniciado
- ✅ 5 tasks concluídas (TASK-0001, TASK-0011, TASK-0005, TASK-0008, TASK-0002)
- 📊 Velocity: 5 tasks em ~5h
- 🎯 17% do sprint concluído
- 🏆 TASK-0002: Aprovada após 3 iterações de review (Score final: 100%)
- 💡 Aprendizados: Object.freeze em hierarquias, tratamento de edge cases, TDD rigoroso

---

## 📌 Notas

### Premissas Importantes:
- **Monorepo**: Nx package-based + pnpm
- **Frontend**: Angular 20+ com Material, standalone components
- **Backend**: NestJS com TypeORM e Swagger
- **Database**: PostgreSQL 18+ via Docker
- **Portas**: Frontend 4200, Backend 3000, PostgreSQL 5432
- **Arquitetura**: Hexagonal em ambos os projetos
- **Qualidade**: Cobertura mínima 90%, TDD obrigatório
- **Variáveis de Ambiente**: Sempre adicionar no .env.example
- **Swagger**: Todo endpoint novo deve ser documentado
- **Commits**: Conventional commits com commitizen
- **Database**: Todas alterações no script init-db.sql (sem migrations por ora)

### Ordem de Execução Sugerida:
1. ✅ Setup inicial (TASK-0001, TASK-0005, TASK-0008, TASK-0011)
2. Configurações base (TASK-0009 a TASK-0013)
3. Projetos core (TASK-0002, TASK-0003, TASK-0016)
4. Testes e qualidade (TASK-0014, TASK-0015)
5. Features e exemplos (TASK-0021)
6. Documentação (TASK-0024)

---

**LEMBRETE:** Toda task deve passar por TODO → DOING → REVIEW → DONE com 100% de aprovação no review.