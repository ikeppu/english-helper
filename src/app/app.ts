import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  template: ` <div class="min-h-screen bg-slate-50">
    <app-header />

    <div class="max-w-4xl mx-auto py-8 px-4">
      <router-outlet />
    </div>
  </div>`,
})
export class App {}
