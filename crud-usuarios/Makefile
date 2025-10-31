.PHONY: help install dev build test clean docker-up docker-down docker-logs setup

# Cores para output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[0;33m
BLUE := \033[0;34m
NC := \033[0m # No Color

# Variáveis
PROJECT_NAME := crud-usuarios
DOCKER_COMPOSE := docker-compose
NX := pnpm nx
PNPM := pnpm

help: ## Mostra este menu de ajuda
	@echo "${GREEN}${PROJECT_NAME} - Makefile${NC}"
	@echo "${YELLOW}Comandos disponíveis:${NC}"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  ${BLUE}%-20s${NC} %s\n", $$1, $$2}'

# ============= Setup =============

install: ## Instala todas as dependências
	@echo "${YELLOW}📦 Instalando dependências...${NC}"
	$(PNPM) install
	@echo "${GREEN}✅ Dependências instaladas!${NC}"

setup: install ## Setup completo do projeto
	@echo "${YELLOW}🔧 Configurando projeto...${NC}"
	@if [ ! -f .env ]; then \
		cp .env.example .env; \
		echo "${GREEN}✅ Arquivo .env criado${NC}"; \
	fi
	@$(MAKE) docker-up
	@echo "${GREEN}✅ Setup completo!${NC}"

# ============= Desenvolvimento =============

dev: ## Inicia ambiente de desenvolvimento
	@echo "${YELLOW}🚀 Iniciando ambiente de desenvolvimento...${NC}"
	@$(MAKE) docker-up
	$(PNPM) start

dev-frontend: ## Inicia apenas o frontend
	@echo "${YELLOW}🎨 Iniciando frontend...${NC}"
	$(PNPM) start:frontend

dev-backend: ## Inicia apenas o backend
	@echo "${YELLOW}⚙️ Iniciando backend...${NC}"
	@$(MAKE) docker-up
	$(PNPM) start:backend

# ============= Build =============

build: ## Build de produção
	@echo "${YELLOW}🔨 Criando build de produção...${NC}"
	$(PNPM) build
	@echo "${GREEN}✅ Build concluído!${NC}"

build-frontend: ## Build do frontend
	@echo "${YELLOW}🎨 Build do frontend...${NC}"
	$(NX) build frontend

build-backend: ## Build do backend
	@echo "${YELLOW}⚙️ Build do backend...${NC}"
	$(NX) build backend

# ============= Testes =============

test: ## Executa todos os testes
	@echo "${YELLOW}🧪 Executando testes...${NC}"
	$(PNPM) test

test-coverage: ## Executa testes com cobertura
	@echo "${YELLOW}📊 Executando testes com cobertura...${NC}"
	$(PNPM) test:coverage

test-watch: ## Executa testes em modo watch
	@echo "${YELLOW}👀 Testes em modo watch...${NC}"
	$(NX) run-many --target=test --all --watch

e2e: ## Executa testes E2E
	@echo "${YELLOW}🎯 Executando testes E2E...${NC}"
	$(PNPM) e2e

# ============= Qualidade de Código =============

lint: ## Verifica linting
	@echo "${YELLOW}🔍 Verificando linting...${NC}"
	$(PNPM) lint

format: ## Formata código
	@echo "${YELLOW}💅 Formatando código...${NC}"
	$(PNPM) format

format-check: ## Verifica formatação
	@echo "${YELLOW}✅ Verificando formatação...${NC}"
	$(PNPM) format:check

# ============= Docker =============

docker-up: ## Inicia containers Docker
	@echo "${YELLOW}🐳 Iniciando containers Docker...${NC}"
	$(DOCKER_COMPOSE) up -d
	@echo "${GREEN}✅ Containers iniciados!${NC}"
	@echo "${BLUE}PostgreSQL: localhost:5432${NC}"
	@echo "${BLUE}PgAdmin: http://localhost:5050${NC}"

docker-down: ## Para containers Docker
	@echo "${YELLOW}🛑 Parando containers Docker...${NC}"
	$(DOCKER_COMPOSE) down
	@echo "${GREEN}✅ Containers parados!${NC}"

docker-restart: docker-down docker-up ## Reinicia containers Docker

docker-logs: ## Mostra logs dos containers
	$(DOCKER_COMPOSE) logs -f

docker-clean: ## Remove containers e volumes
	@echo "${RED}⚠️  Removendo containers e volumes...${NC}"
	$(DOCKER_COMPOSE) down -v
	@echo "${GREEN}✅ Containers e volumes removidos!${NC}"

docker-ps: ## Lista containers em execução
	@echo "${YELLOW}📋 Containers em execução:${NC}"
	$(DOCKER_COMPOSE) ps

# ============= Database =============

db-seed: ## Popula banco com dados de exemplo
	@echo "${YELLOW}🌱 Populando banco de dados...${NC}"
	$(NX) run backend:seed

db-migration-create: ## Cria nova migration
	@echo "${YELLOW}📝 Criando nova migration...${NC}"
	@read -p "Nome da migration: " name; \
	$(NX) run backend:migration:create --name=$$name

db-migration-run: ## Executa migrations pendentes
	@echo "${YELLOW}▶️  Executando migrations...${NC}"
	$(NX) run backend:migration:run

db-migration-revert: ## Reverte última migration
	@echo "${YELLOW}◀️  Revertendo última migration...${NC}"
	$(NX) run backend:migration:revert

# ============= Utilitários =============

clean: ## Limpa arquivos temporários
	@echo "${YELLOW}🧹 Limpando arquivos temporários...${NC}"
	$(PNPM) clean
	@echo "${GREEN}✅ Limpeza concluída!${NC}"

graph: ## Visualiza grafo de dependências
	@echo "${YELLOW}📊 Abrindo grafo de dependências...${NC}"
	$(PNPM) graph

affected: ## Mostra projetos afetados
	@echo "${YELLOW}🎯 Projetos afetados:${NC}"
	$(NX) affected --target=build --base=main

logs-frontend: ## Mostra logs do frontend
	$(NX) run frontend:serve --verbose

logs-backend: ## Mostra logs do backend
	$(NX) run backend:serve --verbose

# ============= Git Hooks =============

hooks-install: ## Instala git hooks
	@echo "${YELLOW}🪝 Instalando git hooks...${NC}"
	$(PNPM) dlx husky install
	@echo "${GREEN}✅ Hooks instalados!${NC}"

pre-commit: lint format-check test ## Executa verificações pre-commit
	@echo "${GREEN}✅ Verificações pre-commit passaram!${NC}"

# ============= Produção =============

prod-build: clean build ## Build completo para produção
	@echo "${GREEN}✅ Build de produção pronto!${NC}"

prod-start: ## Inicia aplicação em modo produção
	@echo "${YELLOW}🚀 Iniciando em modo produção...${NC}"
	NODE_ENV=production $(NX) run-many --target=serve:production --all

# ============= Informações =============

info: ## Mostra informações do sistema
	@echo "${GREEN}Sistema de Agentes - CRUD Usuários${NC}"
	@echo "================================"
	@echo "${BLUE}Node:${NC} $$(node --version)"
	@echo "${BLUE}PNPM:${NC} $$(pnpm --version)"
	@echo "${BLUE}NX:${NC} $$($(NX) --version)"
	@echo "${BLUE}Docker:${NC} $$(docker --version)"
	@echo "================================"

status: docker-ps ## Mostra status geral do projeto
	@echo "${YELLOW}📊 Status do Projeto:${NC}"
	@echo "================================"
	@$(MAKE) docker-ps
	@echo "================================"
	@echo "${BLUE}Frontend:${NC} http://localhost:4200"
	@echo "${BLUE}Backend:${NC} http://localhost:3000"
	@echo "${BLUE}API Docs:${NC} http://localhost:3000/api"
	@echo "${BLUE}PgAdmin:${NC} http://localhost:5050"