import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Library } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Libraries</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Library
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>City</th>
            <th>Postal Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let lib of libraries">
            <td>{{ lib.id }}</td>
            <td>{{ lib.name }}</td>
            <td>{{ lib.address }}</td>
            <td>{{ lib.city }}</td>
            <td>{{ lib.postalCode }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(lib)">✏️</button>
              <button class="btn-icon" (click)="deleteLibrary(lib.id!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="libraries.length === 0">
            <td colspan="6" style="text-align: center; color: var(--text-secondary)">No libraries found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveLibrary()">
      <div class="form-group">
        <label>Name</label>
        <input type="text" class="form-control" [(ngModel)]="currentLibrary.name" placeholder="Library Name">
      </div>
      <div class="form-group">
        <label>Address</label>
        <input type="text" class="form-control" [(ngModel)]="currentLibrary.address" placeholder="123 Main St">
      </div>
      <div class="form-group">
        <label>City</label>
        <input type="text" class="form-control" [(ngModel)]="currentLibrary.city" placeholder="Metropolis">
      </div>
      <div class="form-group">
        <label>Postal Code</label>
        <input type="number" class="form-control" [(ngModel)]="currentLibrary.postalCode" placeholder="10001">
      </div>
    </app-dialog>
  `
})
export class LibraryComponent implements OnInit {
  private api = inject(ApiService);

  libraries: Library[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentLibrary: Library = { name: '', address: '', city: '', postalCode: 0 };

  ngOnInit() {
    this.loadLibraries();
  }

  loadLibraries() {
    this.api.getLibraries().subscribe(data => this.libraries = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Library';
    this.currentLibrary = { name: '', address: '', city: '', postalCode: 0 };
    this.isDialogOpen = true;
  }

  openEditDialog(library: Library) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Library';
    this.currentLibrary = { ...library };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveLibrary() {
    this.isSaving = true;
    if (this.isEditing && this.currentLibrary.id) {
      this.api.updateLibrary(this.currentLibrary.id, this.currentLibrary).subscribe({
        next: () => {
          this.loadLibraries();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createLibrary(this.currentLibrary).subscribe({
        next: () => {
          this.loadLibraries();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteLibrary(id: number) {
    if (confirm('Are you sure you want to delete this library?')) {
      this.api.deleteLibrary(id).subscribe(() => this.loadLibraries());
    }
  }
}
