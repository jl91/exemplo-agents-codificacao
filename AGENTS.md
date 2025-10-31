# AGENTS.md

Este arquivo fornece orientações ao Claude Code (claude.ai/code) ao trabalhar com código neste repositório.

## ⚠️ IMPORTANTE: SEMPRE RELEIA ESTE ARQUIVO

**Cada agente deve SEMPRE reler este arquivo AGENTS.md quando for acionado para reciclar o contexto e garantir que está seguindo as diretrizes mais atualizadas.**

## Sistema de Agentes de Desenvolvimento

Este projeto utiliza um sistema de 5 agentes especializados para gerenciar o pipeline de desenvolvimento. Todos os agentes estão definidos na pasta `.agents/` e devem ser usados em sequência.

## 🔄 Fluxo de Desenvolvimento Padrão

```mermaid
graph TD
    A[Nova Demanda] --> B[Agente Coordenador]
    B --> C[Agente Refinador]
    C --> D[Agente Coder]
    D --> E[Agente Reviewer]
    E -->|Aprovado 100%| F[Agente Post-Review]
    E -->|Reprovado| D
    F --> G[Board Atualizada + Commit]
```

## 🤖 Agentes do Sistema

### 1. Agente Coordenador (`.agents/agente-coordenador.md`)
- **Modelo:** Claude Haiku 4.5
- **Função:** Receber TODAS as demandas e rotear para o agente apropriado
- **Regra:** Nenhuma tarefa pode começar sem passar por ele

### 2. Agente Refinador (`.agents/agente-refinador.md`)
- **Modelo:** Claude Opus 4.1
- **Função:** Refinar demandas e criar tasks detalhadas no WIP.md
- **Regra:** SEMPRE perguntar quando tiver dúvidas, NUNCA assumir

### 3. Agente Coder (`.agents/agente-coder.md`)
- **Modelo:** Claude Sonnet 4.5
- **Função:** Implementar código seguindo TDD e boas práticas
- **Regras:**
  - TDD obrigatório (teste primeiro)
  - Imutabilidade em todos os objetos
  - Arquitetura hexagonal
  - TypeScript/NestJS/Angular
  - Cobertura mínima 90%
  - Documentação na pasta `docs/`

### 4. Agente Reviewer (`.agents/agente-reviewer.md`)
- **Modelo:** Claude Sonnet 4.5
- **Função:** Validar código e garantir 100% dos critérios
- **Regra:** Se não atingir 100%, deve reprovar e voltar para correção

### 5. Agente Post-Review (`.agents/agente-post-review.md`)
- **Modelo:** Claude Haiku 4.5
- **Função:** Atualizar board WIP.md e fazer commits
- **Regra:** Só atua quando review passar com 100%

## 📋 Board WIP.md

A board `WIP.md` na raiz do projeto gerencia todas as tasks:

- **📝 TODO:** Tasks criadas pelo refinador
- **🔄 DOING:** Tasks em desenvolvimento
- **👀 REVIEW:** Tasks aguardando revisão
- **✅ DONE:** Tasks aprovadas e concluídas

**REGRA FUNDAMENTAL:** Nenhuma task pode ser iniciada sem estar registrada no WIP.md

## 🎯 Processo de Desenvolvimento

### Passo 1: Receber Demanda
```
Usuário → @agente-coordenador
"Preciso implementar [funcionalidade]"
```

### Passo 2: Refinar e Questionar
```
@agente-coordenador → @agente-refinador
Refinador analisa e pergunta detalhes ao engenheiro
```

### Passo 3: Criar Tasks
```
@agente-refinador → WIP.md
Cria tasks detalhadas com critérios de aceitação
```

### Passo 4: Implementar com TDD
```
@agente-coder
1. Escreve teste (RED)
2. Implementa código (GREEN)
3. Refatora (REFACTOR)
```

### Passo 5: Revisar Código
```
@agente-reviewer
Valida 100% dos critérios ou reprova
```

### Passo 6: Atualizar Board
```
@agente-post-review
Move tasks para DONE e faz commit
```

## 💡 Comandos de Desenvolvimento

### Configuração Inicial
```bash
# Criar ambiente virtual Python (se aplicável)
python -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate

# Instalar dependências
npm install  # Para projetos Node.js/NestJS/Angular
```

### Execução
```bash
# Backend NestJS
npm run start:dev

# Frontend Angular
ng serve

# Testes
npm test
npm run test:e2e
npm run test:cov
```

### Verificação de Qualidade
```bash
# Linting
npm run lint

# Formatação
npm run format

# Build
npm run build

# Verificar cobertura
npm run test:cov
```

## 🏗️ Arquitetura do Sistema

### Estrutura de Pastas (Hexagonal)
```
src/
├── domain/          # Entidades e regras de negócio
├── application/     # Casos de uso e DTOs
├── infrastructure/  # Implementações concretas
├── adapters/        # Controllers e Gateways
└── docs/           # Documentação gerada pelos agentes
```

### Princípios Obrigatórios

1. **TDD (Test-Driven Development)**
   - Teste sempre primeiro
   - Padrão AAA (Arrange, Act, Assert)
   - Princípios F.I.R.S.T

2. **Imutabilidade**
   - Usar `readonly` e `const`
   - `Object.freeze()` em todos os retornos
   - Sem mutações diretas

3. **TypeScript Strict**
   - ZERO uso de `any`
   - Sempre tipar classes e interfaces
   - Tipos explícitos

4. **Arquitetura Hexagonal**
   - Separação clara de camadas
   - Domain isolado de infraestrutura
   - Dependency injection

5. **Cobertura de Testes**
   - Mínimo 90% obrigatório
   - Testes unitários e E2E
   - Todos os caminhos críticos

## 📊 Critérios de Aceitação

Para uma task ser considerada DONE:

- ✅ Código implementado com TDD
- ✅ 100% dos testes passando
- ✅ Cobertura mínima de 90%
- ✅ Sem uso de `any` ou `unknown` sem tipagem
- ✅ Todos os objetos imutáveis
- ✅ Arquitetura hexagonal seguida
- ✅ Review aprovado com 100%
- ✅ Documentação criada em `docs/`
- ✅ Board WIP.md atualizada
- ✅ Commit realizado

## 🚨 Regras Importantes

1. **Sempre reler AGENTS.md** ao iniciar trabalho
2. **Nunca pular etapas** do pipeline
3. **Sempre questionar** quando houver dúvidas
4. **Nunca assumir** informações não fornecidas
5. **Documentar tudo** na pasta `docs/`
6. **Cobertura 90%** é inegociável
7. **Review 100%** ou volta para correção
8. **Commits automáticos** após aprovação

## 📝 Convenções de Código

### NestJS
- Usar decorators apropriados
- Dependency injection sempre
- Guards e Interceptors quando necessário
- DTOs com class-validator

### Angular
- ChangeDetection.OnPush sempre
- Reactive Forms obrigatório
- Observables com unsubscribe
- Componentes imutáveis

### Testes
- Padrão AAA obrigatório
- F.I.R.S.T principles
- Mocks apropriados
- Casos de erro cobertos

## 🔍 Verificação Contínua

Antes de marcar qualquer task como concluída:

```bash
# Verificar tipos
npx tsc --noEmit

# Verificar linting
npm run lint

# Verificar testes
npm test

# Verificar cobertura
npm run test:cov

# Verificar build
npm run build
```

## 📈 Métricas de Qualidade

O sistema rastreia automaticamente:
- Velocity (tasks/semana)
- Lead time (tempo TODO → DONE)
- Taxa de retrabalho
- Cobertura de código
- Taxa de aprovação no primeiro review

## 🆘 Suporte e Escalonamento

- Se houver **dúvidas**: @agente-refinador deve perguntar
- Se houver **bloqueios**: Escalar para o engenheiro
- Se houver **conflitos**: @agente-coordenador decide
- Se houver **regressões**: @agente-reviewer reprova

## 🎯 Objetivo Final

Entregar código de **altíssima qualidade** com:
- Zero bugs
- Alta manutenibilidade
- Documentação completa
- Testes abrangentes
- Arquitetura limpa

---

**LEMBRE-SE:** Este arquivo deve ser relido por TODOS os agentes ao serem acionados para garantir consistência e qualidade no desenvolvimento.