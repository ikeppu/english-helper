import { Injectable, signal, effect, computed } from '@angular/core';

export interface Word {
  id: string;
  en: string;
  ru: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class WordService {
  private readonly STORAGE_KEY = 'vocab_words';
  words = signal<Word[]>(this.loadFromStorage());

  remainingSlots = computed(() => 15 - this.words().length);

  // Automatically save to LocalStorage whenever the signal changes
  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.words()));
    });
  }

  canAddMore = computed(() => this.words().length < 15);

  addWord(word: Omit<Word, 'id'>) {
    if (!this.canAddMore()) {
      console.warn('Limit reached!');
      return;
    }
    const newWord = { ...word, id: crypto.randomUUID() };
    this.words.update((current) => [...current, newWord]);
  }

  removeWord(id: string) {
    this.words.update((current) => current.filter((w) => w.id !== id));
  }

  private loadFromStorage(): Word[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
}
