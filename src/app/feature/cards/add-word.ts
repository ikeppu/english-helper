import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { WordService } from '../../core/services/word';

@Component({
  selector: 'app-add-word',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
  ],
  template: `
    <mat-expansion-panel class="mb-8 border-2 border-blue-100 shadow-none">
      <mat-expansion-panel-header>
        <mat-panel-title class="text-blue-600 font-bold">
          <mat-icon class="mr-2">add_circle</mat-icon> Add New Word
        </mat-panel-title>
        <mat-panel-description>
          {{ 15 - wordService.words().length }} slots remaining
        </mat-panel-description>
      </mat-expansion-panel-header>

      <form [formGroup]="wordForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-4 mt-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <mat-form-field appearance="outline">
            <mat-label>English Word</mat-label>
            <input matInput formControlName="en" placeholder="e.g. Resilience" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Russian Translation</mat-label>
            <input matInput formControlName="ru" placeholder="e.g. Устойчивость" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Small Description</mat-label>
          <textarea
            matInput
            formControlName="description"
            placeholder="Short context or usage..."
          ></textarea>
        </mat-form-field>

        <button
          mat-flat-button
          color="primary"
          class="w-full h-12"
          [disabled]="wordForm.invalid || !wordService.canAddMore()"
        >
          ADD TO COLLECTION
        </button>
      </form>
    </mat-expansion-panel>
  `,
})
export class AddWordComponent {
  wordService = inject(WordService);

  wordForm = new FormGroup({
    en: new FormControl('', [Validators.required]),
    ru: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.maxLength(100)]),
  });

  onSubmit() {
    if (this.wordForm.valid && this.wordService.canAddMore()) {
      const formValue = this.wordForm.value;

      this.wordService.addWord({
        en: formValue.en!,
        ru: formValue.ru!,
        description: formValue.description || '',
      });

      this.wordForm.reset();
    }
  }
}
