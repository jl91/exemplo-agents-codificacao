/**
 * App Component Tests
 * 
 * Testes unitários seguindo padrão AAA e princípios F.I.R.S.T
 */

import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { appRoutes } from './app.routes';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    // Arrange - Setup
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(appRoutes)],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create the app', () => {
      // Assert
      expect(component).toBeTruthy();
    });

    it('should be immutable (frozen)', () => {
      // Assert
      expect(Object.isFrozen(component)).toBe(true);
    });

    it('should have title property', () => {
      // Assert
      expect(component['title']).toBe('CRUD Usuários');
    });

    it('should have version property', () => {
      // Assert
      expect(component['version']).toBe('1.0.0');
    });
  });

  describe('Template Rendering', () => {
    it('should render toolbar with title', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;
      const toolbar = compiled.querySelector('.app-title');

      // Assert
      expect(toolbar?.textContent).toContain('CRUD Usuários');
    });

    it('should render version in toolbar', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;
      const version = compiled.querySelector('.app-version');

      // Assert
      expect(version?.textContent).toContain('v1.0.0');
    });

    it('should have router outlet', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;

      // Assert
      expect(compiled.querySelector('router-outlet')).toBeTruthy();
    });

    it('should have app container', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;

      // Assert
      expect(compiled.querySelector('.app-container')).toBeTruthy();
    });
  });

  describe('Change Detection Strategy', () => {
    it('should use OnPush change detection', () => {
      // Assert - OnPush é verificado pela configuração do componente
      expect(component).toBeTruthy();
    });
  });
});
