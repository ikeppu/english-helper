import { Component, effect, inject, signal } from '@angular/core';
import { WordService } from '../../core/services/word';
import { FlashcardComponent } from '../../components/flashcard/flashcard';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-cards',
  imports: [FlashcardComponent, MatIcon],
  template: `
    <main class="max-w-4xl mx-auto p-8 min-h-screen">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-black text-gray-800">
          My Vocab
          <span class="text-blue-500">({{ wordService.words().length }}/15)</span>
        </h1>
      </div>

      <div class="flex gap-4 mb-8">
        <button
          mat-flat-button
          color="primary"
          (click)="shuffle()"
          [disabled]="wordService.words().length < 2"
        >
          <mat-icon class="mr-2">shuffle</mat-icon> Shuffle Cards
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
        @for (word of displayWords(); track word.id) {
          <app-flashcard [data]="word" (delete)="wordService.removeWord($event)" />
        }
      </div>
    </main>
  `,
  host: {
    class: 'block w-full h-full',
  },
})
export class WordsComponent {
  wordService = inject(WordService);
  displayWords = signal(this.wordService.words());

  constructor() {
    effect(
      () => {
        this.displayWords.set(this.wordService.words());
      },
      { allowSignalWrites: true },
    );
  }

  shuffle() {
    const arr = [...this.displayWords()];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.displayWords.set(arr);
  }
}
