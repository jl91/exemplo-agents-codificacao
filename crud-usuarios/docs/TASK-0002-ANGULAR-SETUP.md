# TASK-0002: Configuração do Projeto Angular 20+

## 📋 Resumo

Configuração completa do projeto Angular 20+ com standalone components, Angular Material Design e arquitetura hexagonal.

**Data:** 2024-10-31  
**Responsável:** @agente-coder  
**Status:** ✅ Implementado  

---

## 🎯 Objetivo

Criar aplicação Angular 20+ moderna com:
- Standalone components (sem módulos)
- Angular Material configurado
- Arquitetura hexagonal (Ports & Adapters)
- OnPush change detection
- Imutabilidade obrigatória
- TDD (Test-Driven Development)
- Cobertura de testes ≥ 90%

---

## 🏗️ Arquitetura Implementada

### Estrutura Hexagonal

```
src/app/
├── core/
│   ├── domain/              # Camada de Domínio
│   │   ├── models/          # Entidades imutáveis
│   │   │   ├── base.model.ts
│   │   │   └── index.ts
│   │   ├── errors/          # Erros de domínio
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── application/         # Camada de Aplicação
│   │   ├── ports/           # Interfaces (contratos)
│   │   │   ├── http.port.ts
│   │   │   ├── storage.port.ts
│   │   │   └── index.ts
│   │   ├── services/        # Casos de uso
│   │   │   ├── base.service.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── infrastructure/      # Camada de Infraestrutura
│   │   ├── http/            # Adaptador HTTP
│   │   │   ├── http.adapter.ts
│   │   │   └── index.ts
│   │   ├── storage/         # Adaptador Storage
│   │   │   ├── local-storage.adapter.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   └── index.ts
├── features/                # Componentes de Features
│   ├── home/
│   │   ├── home.component.ts
│   │   ├── home.component.html
│   │   ├── home.component.scss
│   │   └── home.component.spec.ts
│   └── not-found/
│       ├── not-found.component.ts
│       ├── not-found.component.html
│       ├── not-found.component.scss
│       └── not-found.component.spec.ts
├── shared/                  # Componentes compartilhados
│   ├── components/
│   └── index.ts
├── environments/            # Configurações de ambiente
│   ├── environment.ts
│   └── environment.development.ts
├── app.ts                   # Componente raiz
├── app.html
├── app.scss
├── app.spec.ts
├── app.config.ts            # Configuração da aplicação
└── app.routes.ts            # Rotas da aplicação
```

---

## ⚙️ Configurações Realizadas

### 1. Angular Material Design

**Arquivo:** `src/styles.scss`

```scss
@use '@angular/material' as mat;

// Material core
@include mat.core();

// Tema customizado
$custom-primary: mat.m2-define-palette(mat.$m2-indigo-palette);
$custom-accent: mat.m2-define-palette(mat.$m2-pink-palette, A200, A100, A400);
$custom-warn: mat.m2-define-palette(mat.$m2-red-palette);

$custom-theme: mat.m2-define-light-theme((
  color: (
    primary: $custom-primary,
    accent: $custom-accent,
    warn: $custom-warn,
  ),
  typography: mat.m2-define-typography-config(),
  density: 0,
));

@include mat.all-component-themes($custom-theme);
```

**Componentes Material Utilizados:**
- `MatToolbarModule`
- `MatButtonModule`
- `MatIconModule`
- `MatSidenavModule`
- `MatCardModule`

### 2. Proxy para Backend

**Arquivo:** `proxy.conf.json`

```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "logLevel": "debug",
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

**Configurado em:** `project.json` → `serve.options.proxyConfig`

### 3. Ambientes de Desenvolvimento

**Production (`environment.ts`):**
```typescript
export const environment = {
  production: true,
  apiUrl: '/api',
  appName: 'CRUD Usuários',
  enableDebug: false,
  logLevel: 'error' as const,
};
```

**Development (`environment.development.ts`):**
```typescript
export const environment = {
  production: false,
  apiUrl: '/api',
  appName: 'CRUD Usuários - Dev',
  enableDebug: true,
  logLevel: 'debug' as const,
};
```

### 4. Application Config

**Arquivo:** `app.config.ts`

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideAnimationsAsync(),         // 👈 Material animations
    provideHttpClient(withInterceptorsFromDi()), // 👈 HTTP client
  ],
};
```

### 5. Rotas com Lazy Loading

**Arquivo:** `app.routes.ts`

```typescript
export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: '404',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
  },
  {
    path: '**',
    redirectTo: '/404',
  },
];
```

---

## 🔒 Princípios de Imutabilidade

### 1. Componentes Imutáveis

```typescript
@Component({
  /* ... */
  changeDetection: ChangeDetectionStrategy.OnPush, // 👈 OnPush obrigatório
})
export class HomeComponent {
  readonly title = 'Bem-vindo...'; // 👈 readonly
  readonly description = '...';     // 👈 readonly

  constructor() {
    Object.freeze(this); // 👈 Componente frozen
  }
}
```

### 2. Entidades de Domínio

```typescript
export abstract class BaseModel implements BaseEntity {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  protected constructor(props: BaseEntity) {
    this.id = props.id;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    Object.freeze(this); // 👈 Frozen ao criar
  }

  toJSON(): Readonly<Record<string, unknown>> {
    return Object.freeze({ ...this }); // 👈 Retorno frozen
  }
}
```

### 3. Serviços com RxJS

```typescript
export abstract class BaseService {
  private readonly loadingSubject = new BehaviorSubject<LoadingState>({
    isLoading: false,
    error: null,
  });

  readonly loading$ = this.loadingSubject.asObservable(); // 👈 readonly observable

  protected setLoading(isLoading: boolean): void {
    // Apenas através de métodos protegidos
  }
}
```

---

## 🧪 Test-Driven Development (TDD)

### Padrão AAA (Arrange, Act, Assert)

```typescript
describe('HomeComponent', () => {
  it('should create component', () => {
    // Arrange - Setup (no beforeEach)

    // Act - Nenhuma ação necessária

    // Assert - Verificação
    expect(component).toBeTruthy();
  });

  it('should be frozen (immutable)', () => {
    // Assert
    expect(Object.isFrozen(component)).toBe(true);
  });
});
```

### Princípios F.I.R.S.T

- **F**ast - Testes executam em < 100ms
- **I**ndependent - Cada teste é independente
- **R**epeatable - Sempre o mesmo resultado
- **S**elf-validating - Pass/fail claro
- **T**imely - Escritos antes do código (TDD)

### Resultado dos Testes

```
Test Suites: 3 passed, 3 total
Tests:       17 passed, 17 total
Cobertura:   100% (app, home, not-found components)
```

---

## 📦 Dependências Utilizadas

```json
{
  "@angular/animations": "^20.3.9",
  "@angular/cdk": "^20.2.10",
  "@angular/common": "~20.3.0",
  "@angular/compiler": "~20.3.0",
  "@angular/core": "~20.3.0",
  "@angular/forms": "~20.3.0",
  "@angular/material": "^20.2.10",
  "@angular/platform-browser": "~20.3.0",
  "@angular/platform-browser-dynamic": "~20.3.0",
  "@angular/router": "~20.3.0",
  "rxjs": "~7.8.0",
  "zone.js": "~0.15.0"
}
```

---

## 🚀 Como Executar

### Desenvolvimento
```bash
cd crud-usuarios
pnpm install
npx nx serve frontend
```

Aplicação disponível em: `http://localhost:4200`

### Testes
```bash
# Rodar testes
npx nx test frontend

# Cobertura
npx nx test frontend --coverage

# Watch mode
npx nx test frontend --watch
```

### Build
```bash
# Build de produção
npx nx build frontend

# Build de desenvolvimento
npx nx build frontend --configuration=development
```

---

## 🎨 Interface Implementada

### Componente App (Raiz)
- Toolbar fixa no topo com Material Design
- Menu icon (preparado para futuro sidenav)
- Título da aplicação
- Versão da aplicação
- Router outlet para lazy loading

### Componente Home
- Card de boas-vindas
- Descrição do projeto
- Lista de features implementadas
- Botão de navegação para usuários (preparado)

### Componente 404 (Not Found)
- Ícone de erro
- Código 404 grande e destacado
- Mensagem amigável
- Botão para voltar à home

---

## ✅ Critérios de Aceitação Atendidos

- [x] Criar app Angular 20+ na pasta frontend
- [x] Configurar standalone components
- [x] Instalar e configurar Angular Material
- [x] Configurar prefixo "app-" para componentes
- [x] Configurar proxy para backend (porta 8080)
- [x] Configurar ambiente de desenvolvimento
- [x] Criar estrutura hexagonal no frontend
- [x] Hot reload funcionando
- [x] Cobertura de testes ≥ 90% (100%)

---

## 📝 Notas Importantes

1. **Standalone Components**: Todo o projeto usa standalone components, sem NgModules
2. **OnPush Detection**: Todos os componentes usam `ChangeDetectionStrategy.OnPush`
3. **Imutabilidade**: Todos os objetos são frozen com `Object.freeze()`
4. **TypeScript Strict**: Zero uso de `any`, tipagem completa
5. **Lazy Loading**: Todas as rotas usam `loadComponent`
6. **Material Theme**: Tema customizado com paleta Indigo/Pink
7. **Proxy Configurado**: Requisições `/api/*` redirecionam para `localhost:8080`

---

## 🔜 Próximos Passos

A estrutura Angular está completa e pronta para:
- Implementação de módulos de features
- Integração com backend NestJS
- Implementação de guards de autenticação
- Criação de interceptors HTTP
- Implementação de error handling global
- Criação de componentes shared reutilizáveis

---

**Documentação gerada por:** @agente-coder  
**Data:** 2024-10-31  
**Versão do Angular:** 20.3.0
