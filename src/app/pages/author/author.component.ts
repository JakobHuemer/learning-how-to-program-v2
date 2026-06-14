import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Author } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-author',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Authors</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Author
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let author of authors">
            <td>{{ author.id }}</td>
            <td>{{ author.name }}</td>
            <td>{{ author.email }}</td>
            <td>{{ author.phoneNumber }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(author)">✏️</button>
              <button class="btn-icon" (click)="deleteAuthor(author.id!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="authors.length === 0">
            <td colspan="5" style="text-align: center; color: var(--text-secondary)">No authors found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveAuthor()">
      <div class="form-group">
        <label>Name</label>
        <input type="text" class="form-control" [(ngModel)]="currentAuthor.name" placeholder="John Doe">
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" class="form-control" [(ngModel)]="currentAuthor.email" placeholder="john@example.com">
      </div>
      <div class="form-group">
        <label>Phone Number</label>
        <input type="text" class="form-control" [(ngModel)]="currentAuthor.phoneNumber" placeholder="+123456789">
      </div>
    </app-dialog>
  `
})
export class AuthorComponent implements OnInit {
  private api = inject(ApiService);

  authors: Author[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentAuthor: Author = { name: '', email: '', phoneNumber: '' };

  ngOnInit() {
    this.loadAuthors();
  }

  loadAuthors() {
    this.api.getAuthors().subscribe(data => this.authors = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Author';
    this.currentAuthor = { name: '', email: '', phoneNumber: '' };
    this.isDialogOpen = true;
  }

  openEditDialog(author: Author) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Author';
    this.currentAuthor = { ...author };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveAuthor() {
    this.isSaving = true;
    if (this.isEditing && this.currentAuthor.id) {
      this.api.updateAuthor(this.currentAuthor.id, this.currentAuthor).subscribe({
        next: () => {
          this.loadAuthors();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createAuthor(this.currentAuthor).subscribe({
        next: () => {
          this.loadAuthors();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteAuthor(id: number) {
    if (confirm('Are you sure you want to delete this author?')) {
      this.api.deleteAuthor(id).subscribe(() => this.loadAuthors());
    }
  }
}
