# Exemplo de Fluxo Completo do Sistema de Agentes

## Cenário: Implementar Sistema de Autenticação JWT

### 1️⃣ Usuário Solicita Nova Funcionalidade

```markdown
Usuário: "Preciso implementar autenticação JWT no sistema com login, logout e refresh token"
```

---

### 2️⃣ Agente Coordenador (Haiku) Recebe e Roteia

```markdown
@agente-coordenador:

📋 Nova demanda recebida: Sistema de Autenticação JWT

**Análise:**
- Tipo: nova_funcionalidade
- Complexidade: Alta
- Componentes: Backend (NestJS) + Frontend (Angular)

**Roteamento:** Enviando para @agente-refinador

@agente-refinador

**Demanda:** DEM-001
**Tipo:** nova_funcionalidade
**Descrição:** Implementar sistema completo de autenticação JWT com login, logout e refresh token
**Prioridade:** ALTA

Por favor, refine esta demanda e crie as tasks necessárias.
```

---

### 3️⃣ Agente Refinador (Opus) Analisa e Questiona

```markdown
@agente-refinador:

Recebi a demanda DEM-001 sobre autenticação JWT.

@engenheiro

Antes de criar as tasks, preciso esclarecer alguns pontos:

1. **Expiração dos Tokens:**
   - Qual tempo de expiração para o access token? (15min, 30min, 1h?)
   - Qual tempo para o refresh token? (7 dias, 30 dias?)

2. **Armazenamento:**
   - Onde armazenar os tokens no frontend? (localStorage, sessionStorage, cookies httpOnly?)
   - Precisa de blacklist para tokens revogados?

3. **Dados do Token:**
   - Quais informações incluir no payload? (userId, email, roles?)
   - Precisa de diferentes níveis de permissão (roles/permissions)?

4. **Segurança:**
   - Implementar rate limiting no login?
   - Precisa de 2FA (two-factor authentication)?
   - Bloquear conta após X tentativas falhas?

5. **Integrações:**
   - Login social (Google, Facebook, etc)?
   - Single Sign-On (SSO)?

Por favor, forneça essas informações para criar tasks precisas.
```

---

### 4️⃣ Engenheiro Responde

```markdown
Engenheiro:

1. Access token: 15 minutos, Refresh token: 7 dias
2. Cookies httpOnly para máxima segurança, sim para blacklist
3. Payload: userId, email, roles. Sim, precisamos de roles (user, admin)
4. Sim rate limiting (5 tentativas/minuto), não precisa 2FA agora, bloquear após 5 tentativas
5. Não precisa login social ou SSO nesta versão
```

---

### 5️⃣ Agente Refinador Cria Tasks no WIP.md

```markdown
@agente-refinador:

✅ Tasks criadas e adicionadas ao WIP.md:

## 📝 TODO

### [TASK-0001] Design da API de Autenticação
**Prioridade:** ALTA
**Estimativa:** 2h
**Descrição:** Definir endpoints, DTOs e fluxo de autenticação
**Critérios de Aceitação:**
- [ ] Definir endpoints: /auth/login, /auth/logout, /auth/refresh
- [ ] Especificar DTOs de request/response
- [ ] Documentar fluxo de autenticação
- [ ] Criar diagrama de sequência
**Tags:** #design #api #auth

### [TASK-0002] Implementar JWT Service (NestJS)
**Prioridade:** ALTA
**Estimativa:** 3h
**Descrição:** Criar service para geração e validação de tokens JWT
**Critérios de Aceitação:**
- [ ] Gerar access token (15min expiração)
- [ ] Gerar refresh token (7 dias expiração)
- [ ] Validar tokens
- [ ] Implementar blacklist de tokens
- [ ] Cobertura de testes ≥ 90%
**Tags:** #backend #nestjs #jwt

### [TASK-0003] Implementar Auth Controller
**Prioridade:** ALTA
**Estimativa:** 3h
**Descrição:** Criar controller com endpoints de autenticação
**Critérios de Aceitação:**
- [ ] POST /auth/login com rate limiting (5/min)
- [ ] POST /auth/logout com blacklist
- [ ] POST /auth/refresh para renovar token
- [ ] Validação de entrada com class-validator
- [ ] Tratamento de erros apropriado
- [ ] Cobertura de testes ≥ 90%
**Tags:** #backend #nestjs #api

### [TASK-0004] Implementar Auth Guard
**Prioridade:** ALTA
**Estimativa:** 2h
**Descrição:** Criar guards para proteção de rotas
**Critérios de Aceitação:**
- [ ] JwtAuthGuard para validar tokens
- [ ] RolesGuard para verificar permissões
- [ ] Aplicar em rotas protegidas
- [ ] Testes unitários com mocks
**Tags:** #backend #security #nestjs

### [TASK-0005] Implementar User Service
**Prioridade:** ALTA
**Estimativa:** 3h
**Descrição:** Service para gerenciar usuários e autenticação
**Critérios de Aceitação:**
- [ ] Validar credenciais (email/senha)
- [ ] Hash de senha com bcrypt
- [ ] Bloquear após 5 tentativas falhas
- [ ] Gerenciar roles (user/admin)
- [ ] Cobertura ≥ 90%
**Tags:** #backend #user #security

### [TASK-0006] Criar Auth Service Angular
**Prioridade:** ALTA
**Estimativa:** 3h
**Descrição:** Service para autenticação no frontend
**Critérios de Aceitação:**
- [ ] Métodos login/logout/refresh
- [ ] Armazenar tokens em cookies httpOnly
- [ ] Auto-refresh antes de expirar
- [ ] Observable do estado de autenticação
- [ ] Interceptor para adicionar token
**Tags:** #frontend #angular #auth

### [TASK-0007] Criar Componente de Login
**Prioridade:** ALTA
**Estimativa:** 3h
**Descrição:** Tela de login com formulário reativo
**Critérios de Aceitação:**
- [ ] Formulário reativo com validação
- [ ] Feedback de erro/sucesso
- [ ] Loading state durante request
- [ ] Redirecionamento após login
- [ ] Design responsivo
**Tags:** #frontend #angular #ui

### [TASK-0008] Implementar Auth Guard Angular
**Prioridade:** ALTA
**Estimativa:** 2h
**Descrição:** Guards para proteger rotas no frontend
**Critérios de Aceitação:**
- [ ] CanActivate para rotas protegidas
- [ ] Redirect para login se não autenticado
- [ ] Verificar roles/permissões
- [ ] Testes unitários
**Tags:** #frontend #angular #routing

### [TASK-0009] Criar Testes E2E
**Prioridade:** ALTA
**Estimativa:** 4h
**Descrição:** Testes end-to-end do fluxo completo
**Critérios de Aceitação:**
- [ ] Teste de login bem-sucedido
- [ ] Teste de login com credenciais inválidas
- [ ] Teste de logout
- [ ] Teste de refresh token
- [ ] Teste de expiração de token
- [ ] Teste de rate limiting
**Tags:** #teste #e2e #qualidade

### [TASK-0010] Documentação da API
**Prioridade:** MÉDIA
**Estimativa:** 2h
**Descrição:** Documentar API com Swagger
**Critérios de Aceitação:**
- [ ] Configurar Swagger no NestJS
- [ ] Documentar todos os endpoints
- [ ] Exemplos de request/response
- [ ] Códigos de erro documentados
**Tags:** #documentacao #api #swagger

@agente-coordenador: 10 tasks criadas no WIP.md, prontas para implementação.
```

---

### 6️⃣ Agente Coder (Sonnet) Implementa com TDD

```markdown
@agente-coder:

📋 Iniciando implementação das tasks com TDD

## TASK-0002: JWT Service

### 1. RED - Escrevendo testes primeiro:

```typescript
// jwt.service.spec.ts
describe('JwtService', () => {
  it('should generate access token with 15min expiration', async () => {
    const payload = { userId: '123', email: 'test@example.com' };
    const token = await service.generateAccessToken(payload);

    expect(token).toBeDefined();
    expect(typeof token).toBe('string');

    const decoded = jwt.verify(token, secret);
    expect(decoded.exp - decoded.iat).toBe(900); // 15 min
  });

  it('should generate refresh token with 7 days expiration', async () => {
    const payload = { userId: '123' };
    const token = await service.generateRefreshToken(payload);

    const decoded = jwt.verify(token, secret);
    expect(decoded.exp - decoded.iat).toBe(604800); // 7 days
  });

  it('should add token to blacklist on revoke', async () => {
    const token = 'valid.jwt.token';
    await service.revokeToken(token);

    const isBlacklisted = await service.isTokenBlacklisted(token);
    expect(isBlacklisted).toBe(true);
  });
});
```

### 2. GREEN - Implementação mínima:

```typescript
// jwt.service.ts
@Injectable()
export class JwtService {
  constructor(
    private readonly jwtService: NestJwtService,
    private readonly cacheManager: Cache
  ) {}

  async generateAccessToken(payload: TokenPayload): Promise<string> {
    return this.jwtService.sign(payload, { expiresIn: '15m' });
  }

  async generateRefreshToken(payload: RefreshPayload): Promise<string> {
    return this.jwtService.sign(payload, { expiresIn: '7d' });
  }

  async revokeToken(token: string): Promise<void> {
    const decoded = this.jwtService.decode(token) as any;
    const ttl = decoded.exp - Math.floor(Date.now() / 1000);
    await this.cacheManager.set(`blacklist:${token}`, true, ttl);
  }

  async isTokenBlacklisted(token: string): Promise<boolean> {
    const blacklisted = await this.cacheManager.get(`blacklist:${token}`);
    return !!blacklisted;
  }
}
```

### 3. REFACTOR - Aplicando imutabilidade e boas práticas:

```typescript
// jwt.service.ts (refatorado)
@Injectable()
export class JwtService {
  private readonly ACCESS_TOKEN_EXPIRATION = '15m' as const;
  private readonly REFRESH_TOKEN_EXPIRATION = '7d' as const;

  constructor(
    private readonly jwtService: NestJwtService,
    private readonly cacheManager: Cache
  ) {}

  async generateTokenPair(user: Readonly<User>): Promise<Readonly<TokenPair>> {
    const [accessToken, refreshToken] = await Promise.all([
      this.generateAccessToken(user),
      this.generateRefreshToken(user)
    ]);

    return Object.freeze({
      accessToken,
      refreshToken,
      type: 'Bearer',
      expiresIn: 900
    });
  }

  private async generateAccessToken(user: Readonly<User>): Promise<string> {
    const payload = Object.freeze({
      sub: user.id,
      email: user.email,
      roles: user.roles
    });

    return this.jwtService.sign(payload, {
      expiresIn: this.ACCESS_TOKEN_EXPIRATION
    });
  }

  private async generateRefreshToken(user: Readonly<User>): Promise<string> {
    const payload = Object.freeze({
      sub: user.id,
      type: 'refresh'
    });

    return this.jwtService.sign(payload, {
      expiresIn: this.REFRESH_TOKEN_EXPIRATION
    });
  }
}
```

**Status da Implementação:**
- ✅ Testes escritos primeiro (TDD)
- ✅ Imutabilidade aplicada (Object.freeze)
- ✅ Tipos TypeScript explícitos
- ✅ Sem uso de 'any'
- ✅ Arquitetura hexagonal
- ✅ Cobertura: 95%

Continuando com as próximas tasks...
```

---

### 7️⃣ Agente Reviewer (Sonnet) Valida Código

```markdown
@agente-reviewer:

## 🔍 INICIANDO REVIEW - DEM-001

### Análise de Código - TASK-0002: JWT Service

#### ✅ Boas Práticas TypeScript
- [x] Sem uso de 'any' ✓
- [x] Tipos explícitos em todos os métodos ✓
- [x] Const assertions usadas ✓
- [x] Strict mode habilitado ✓
**Score: 100%**

#### ✅ Imutabilidade
- [x] Object.freeze em todos os retornos ✓
- [x] Readonly em parâmetros ✓
- [x] Sem mutações diretas ✓
**Score: 100%**

#### ⚠️ Cobertura de Testes
- [x] Testes unitários: 95% ✓
- [ ] Faltando teste para erro de token expirado ✗
- [x] Testes E2E: pendente (outra task)
**Score: 85%**

#### ✅ Arquitetura
- [x] Separação de responsabilidades ✓
- [x] Dependency injection correto ✓
- [x] Service isolado de infraestrutura ✓
**Score: 100%**

## ❌ REVIEW REPROVADO

**Score Total:** 89% (Mínimo: 100%)

### Correções Necessárias:

#### 1. CRÍTICO - Adicionar teste para token expirado
**Arquivo:** `jwt.service.spec.ts`
**Adicionar:**
```typescript
it('should throw UnauthorizedException for expired token', async () => {
  const expiredToken = 'expired.token.here';

  await expect(service.validateToken(expiredToken))
    .rejects.toThrow(UnauthorizedException);
});
```

#### 2. MÉDIO - Adicionar validação de token no método validateToken
**Arquivo:** `jwt.service.ts`
**Adicionar método:**
```typescript
async validateToken(token: string): Promise<Readonly<TokenPayload>> {
  try {
    if (await this.isTokenBlacklisted(token)) {
      throw new UnauthorizedException('Token revoked');
    }

    const payload = this.jwtService.verify(token);
    return Object.freeze(payload);
  } catch (error) {
    throw new UnauthorizedException('Invalid token');
  }
}
```

@agente-coder: Por favor, aplique as correções e solicite novo review.
```

---

### 8️⃣ Agente Coder Aplica Correções

```markdown
@agente-coder:

📝 Aplicando correções solicitadas pelo reviewer

### Correção 1: Adicionado teste para token expirado ✓
### Correção 2: Adicionado método validateToken ✓

**Nova cobertura:** 96%
**Todos os testes:** Passando (15/15)

@agente-reviewer: Correções aplicadas, solicito novo review.
```

---

### 9️⃣ Agente Reviewer Aprova

```markdown
@agente-reviewer:

## ✅ REVIEW APROVADO

**Score Total:** 100%

### Validações:
| Critério | Status | Score |
|----------|--------|-------|
| TypeScript | ✅ | 100% |
| Cobertura | ✅ | 96% |
| Imutabilidade | ✅ | 100% |
| Arquitetura | ✅ | 100% |
| Testes | ✅ | 100% |

Código aprovado! Encaminhando para @agente-post-review.
```

---

### 🔟 Agente Post-Review (Haiku) Atualiza Board

```markdown
@agente-post-review:

## ✅ Atualizando WIP.md

### Movendo tasks para DONE:
- TASK-0002: JWT Service ✓

### WIP.md Atualizado:

## ✅ DONE

### [TASK-0002] Implementar JWT Service ✓
**Concluído:** 2024-10-30 23:00
**Lead Time:** 2h
**Cobertura:** 96%
**Review Score:** 100%

### Commit realizado:
```bash
git add WIP.md src/services/jwt.service.ts src/services/jwt.service.spec.ts
git commit -m "✅ Review aprovado: DEM-001 - JWT Service implementado

- Implementado JWT Service com TDD
- Cobertura de testes: 96%
- Todos os critérios atendidos
- Score do review: 100%"
```

**Commit hash:** abc123def

## 📊 Métricas Atualizadas:
- Tasks DONE: 1/10
- Progresso: 10%
- Velocity: 0.5 tasks/hora

@agente-coordenador: Task TASK-0002 concluída e board atualizada.
```

---

## Fluxo Resumido

```mermaid
graph TD
    A[Usuário solicita feature] -->|DEM-001| B[Coordenador roteia]
    B --> C[Refinador questiona]
    C --> D[Engenheiro responde]
    D --> E[Refinador cria 10 tasks]
    E --> F[Coder implementa com TDD]
    F --> G[Reviewer valida]
    G -->|Reprovado 89%| H[Coder corrige]
    H --> I[Reviewer aprova 100%]
    I --> J[Post-Review atualiza board]
    J --> K[Commit automático]
```

## Tempo Total Estimado

- **Refinamento:** 1h (incluindo perguntas)
- **Implementação:** 28h (todas as tasks)
- **Review:** 2h
- **Correções:** 1h
- **Total:** ~32h

## Benefícios do Sistema

1. **Qualidade Garantida**: 100% de aprovação obrigatória
2. **Rastreabilidade**: Tudo documentado no WIP.md
3. **Automação**: Commits automáticos após aprovação
4. **TDD Forçado**: Testes sempre primeiro
5. **Imutabilidade**: Código mais seguro e previsível
6. **Sem Ambiguidades**: Refinador sempre questiona
7. **Métricas Automáticas**: Velocity, lead time, etc.

## Como Usar

1. **Inicie uma demanda**: Descreva o que precisa
2. **Responda perguntas**: O refinador vai questionar detalhes
3. **Acompanhe o progresso**: Veja as tasks no WIP.md
4. **Receba notificações**: Quando concluído
5. **Valide o resultado**: Código com 90%+ de cobertura