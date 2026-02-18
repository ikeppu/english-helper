import { Component, input, signal, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Word } from '../../core/services/word';

@Component({
  selector: 'app-flashcard',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  // Host ensures the custom tag doesn't collapse to 0px height
  host: { class: 'block w-full h-64 relative' },
  template: `
    <button
      mat-icon-button
      class="!absolute -top-3 -right-3 !z-[100] pointer-events-auto bg-white shadow-md text-red-600 flex items-center justify-center border border-gray-100"
      (click)="delete.emit(data().id); $event.stopPropagation()"
    >
      <mat-icon>delete</mat-icon>
    </button>

    <div class="perspective-1000 w-full h-full cursor-pointer relative z-0" (click)="toggle()">
      <div
        class="relative w-full h-full transition-transform duration-500 preserve-3d"
        [class.rotate-y-180]="isFlipped()"
      >
        <mat-card
          class="absolute inset-0 w-full h-full m-0 flex flex-col items-center justify-center backface-hidden shadow-lg border border-gray-100"
        >
          <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4"
            >English</span
          >
          <h2 class="text-3xl font-black text-gray-800 leading-none">{{ data().en }}</h2>
        </mat-card>

        <mat-card
          class="absolute inset-0 w-full h-full m-0 flex flex-col items-center justify-center backface-hidden rotate-y-180 bg-blue-50 shadow-lg border border-blue-200"
        >
          <span class="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2"
            >Russian</span
          >
          <h2 class="text-2xl font-bold text-blue-900 leading-none">{{ data().ru }}</h2>
          @if (data().description) {
            <p class="text-sm text-blue-700/70 mt-4 text-center px-6 italic line-clamp-2">
              {{ data().description }}
            </p>
          }
        </mat-card>
      </div>
    </div>
  `,
})
export class FlashcardComponent {
  data = input.required<Word>();
  delete = output<string>();
  isFlipped = signal(false);

  toggle() {
    this.isFlipped.update((v) => !v);
  }
}
