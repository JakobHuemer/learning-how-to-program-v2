import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dialog-overlay" *ngIf="isOpen" (click)="close.emit()">
      <div class="glass-panel dialog-content" (click)="$event.stopPropagation()">
        <div class="dialog-header">
          <h2>{{ title }}</h2>
          <button class="btn-icon" (click)="close.emit()">✕</button>
        </div>
        <div class="dialog-body">
          <ng-content></ng-content>
        </div>
        <div class="dialog-actions">
          <button class="btn btn-danger" (click)="close.emit()">Cancel</button>
          <button class="btn btn-primary" (click)="save.emit()" [disabled]="isSaving">
            {{ isSaving ? 'Saving...' : saveText }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class DialogComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() saveText = 'Save';
  @Input() isSaving = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();
}
