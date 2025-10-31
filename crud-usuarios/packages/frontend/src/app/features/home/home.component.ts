/**
 * Home Component
 * 
 * Página inicial da aplicação
 */

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatButtonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly title = 'Bem-vindo ao Sistema de CRUD de Usuários';
  readonly description = 'Aplicação desenvolvida com Angular 20+ e NestJS';

  constructor() {
    Object.freeze(this);
  }
}
