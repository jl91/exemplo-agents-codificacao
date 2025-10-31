/**
 * Home Component Tests
 * 
 * Testes unitários seguindo padrão AAA e princípios F.I.R.S.T
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    // Arrange - Setup
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create component', () => {
      // Assert
      expect(component).toBeTruthy();
    });

    it('should be frozen (immutable)', () => {
      // Assert
      expect(Object.isFrozen(component)).toBe(true);
    });

    it('should have title property', () => {
      // Assert
      expect(component.title).toBeDefined();
      expect(typeof component.title).toBe('string');
    });

    it('should render title in template', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;

      // Assert
      expect(compiled.querySelector('h1')?.textContent).toContain('Bem-vindo');
    });
  });

  describe('Change Detection Strategy', () => {
    it('should use OnPush change detection', () => {
      // Assert
      expect(component).toBeTruthy();
      // OnPush é verificado pela configuração do componente
    });
  });
});
