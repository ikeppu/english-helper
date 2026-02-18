import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterLink, RouterLinkActive],
  template: `
    <mat-toolbar color="primary" class="flex justify-between items-center shadow-md px-4 lg:px-8">
      <div class="flex items-center gap-2">
        <mat-icon>translate</mat-icon>
        <span class="font-black tracking-tighter text-xl">VOCAB.LOG</span>
      </div>

      <nav class="flex gap-2">
        <a
          mat-button
          routerLink="/"
          routerLinkActive="bg-white/20"
          [routerLinkActiveOptions]="{ exact: true }"
        >
          <mat-icon class="mr-1">style</mat-icon>
          Cards
        </a>

        <a mat-button routerLink="/add-word" routerLinkActive="bg-white/20">
          <mat-icon class="mr-1">add_circle</mat-icon>
          Add New
        </a>
      </nav>
    </mat-toolbar>
  `,
})
export class HeaderComponent {}
