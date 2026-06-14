import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Book, Author } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Books</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Book
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let book of books">
            <td>{{ book.isbn }}</td>
            <td>{{ book.title }}</td>
            <td>{{ book.authorId }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(book)">✏️</button>
              <button class="btn-icon" (click)="deleteBook(book.isbn!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="books.length === 0">
            <td colspan="4" style="text-align: center; color: var(--text-secondary)">No books found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveBook()">
      <div class="form-group">
        <label>Title</label>
        <input type="text" class="form-control" [(ngModel)]="currentBook.title" placeholder="Book Title">
      </div>
      <div class="form-group">
        <label>Author</label>
        <select class="form-control" [(ngModel)]="currentBook.authorId">
          <option *ngFor="let author of authors" [ngValue]="author.id">{{ author.name }}</option>
        </select>
      </div>
    </app-dialog>
  `
})
export class BookComponent implements OnInit {
  private api = inject(ApiService);

  books: Book[] = [];
  authors: Author[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentBook: Book = { title: '', authorId: 0 };

  ngOnInit() {
    this.loadBooks();
    this.api.getAuthors().subscribe(data => this.authors = data);
  }

  loadBooks() {
    this.api.getBooks().subscribe(data => this.books = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Book';
    this.currentBook = { title: '', authorId: this.authors.length > 0 ? this.authors[0].id! : 0 };
    this.isDialogOpen = true;
  }

  openEditDialog(book: Book) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Book';
    this.currentBook = { ...book };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveBook() {
    this.isSaving = true;
    if (this.isEditing && this.currentBook.isbn) {
      this.api.updateBook(this.currentBook.isbn, this.currentBook).subscribe({
        next: () => {
          this.loadBooks();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createBook(this.currentBook).subscribe({
        next: () => {
          this.loadBooks();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteBook(id: number) {
    if (confirm('Are you sure you want to delete this book?')) {
      this.api.deleteBook(id).subscribe(() => this.loadBooks());
    }
  }
}
