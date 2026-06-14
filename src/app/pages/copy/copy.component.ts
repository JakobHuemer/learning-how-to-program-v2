import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Copy, Book, Library } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-copy',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Copies</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Copy
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Book ID</th>
            <th>Library ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let copy of copies">
            <td>{{ copy.id }}</td>
            <td>{{ copy.bookId }}</td>
            <td>{{ copy.libraryId }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(copy)">✏️</button>
              <button class="btn-icon" (click)="deleteCopy(copy.id!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="copies.length === 0">
            <td colspan="4" style="text-align: center; color: var(--text-secondary)">No copies found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveCopy()">
      <div class="form-group">
        <label>Book</label>
        <select class="form-control" [(ngModel)]="currentCopy.bookId">
          <option *ngFor="let book of books" [ngValue]="book.isbn">{{ book.title }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Library</label>
        <select class="form-control" [(ngModel)]="currentCopy.libraryId">
          <option *ngFor="let lib of libraries" [ngValue]="lib.id">{{ lib.name }}</option>
        </select>
      </div>
    </app-dialog>
  `
})
export class CopyComponent implements OnInit {
  private api = inject(ApiService);

  copies: Copy[] = [];
  books: Book[] = [];
  libraries: Library[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentCopy: Copy = { bookId: 0, libraryId: 0 };

  ngOnInit() {
    this.loadCopies();
    this.api.getBooks().subscribe(data => this.books = data);
    this.api.getLibraries().subscribe(data => this.libraries = data);
  }

  loadCopies() {
    this.api.getCopies().subscribe(data => this.copies = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Copy';
    this.currentCopy = { 
      bookId: this.books.length > 0 ? this.books[0].isbn! : 0, 
      libraryId: this.libraries.length > 0 ? this.libraries[0].id! : 0 
    };
    this.isDialogOpen = true;
  }

  openEditDialog(copy: Copy) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Copy';
    this.currentCopy = { ...copy };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveCopy() {
    this.isSaving = true;
    if (this.isEditing && this.currentCopy.id) {
      this.api.updateCopy(this.currentCopy.id, this.currentCopy).subscribe({
        next: () => {
          this.loadCopies();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createCopy(this.currentCopy).subscribe({
        next: () => {
          this.loadCopies();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteCopy(id: number) {
    if (confirm('Are you sure you want to delete this copy?')) {
      this.api.deleteCopy(id).subscribe(() => this.loadCopies());
    }
  }
}
