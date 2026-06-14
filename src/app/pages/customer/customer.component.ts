import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Customers</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Customer
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let customer of customers">
            <td>{{ customer.id }}</td>
            <td>{{ customer.name }}</td>
            <td>{{ customer.phoneNumber }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(customer)">✏️</button>
              <button class="btn-icon" (click)="deleteCustomer(customer.id!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="customers.length === 0">
            <td colspan="4" style="text-align: center; color: var(--text-secondary)">No customers found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveCustomer()">
      <div class="form-group">
        <label>Name</label>
        <input type="text" class="form-control" [(ngModel)]="currentCustomer.name" placeholder="John Doe">
      </div>
      <div class="form-group">
        <label>Phone Number</label>
        <input type="text" class="form-control" [(ngModel)]="currentCustomer.phoneNumber" placeholder="+123456789">
      </div>
    </app-dialog>
  `
})
export class CustomerComponent implements OnInit {
  private api = inject(ApiService);

  customers: Customer[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentCustomer: Customer = { name: '', phoneNumber: '' };

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.api.getCustomers().subscribe(data => this.customers = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Customer';
    this.currentCustomer = { name: '', phoneNumber: '' };
    this.isDialogOpen = true;
  }

  openEditDialog(customer: Customer) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Customer';
    this.currentCustomer = { ...customer };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveCustomer() {
    this.isSaving = true;
    if (this.isEditing && this.currentCustomer.id) {
      this.api.updateCustomer(this.currentCustomer.id, this.currentCustomer).subscribe({
        next: () => {
          this.loadCustomers();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createCustomer(this.currentCustomer).subscribe({
        next: () => {
          this.loadCustomers();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteCustomer(id: number) {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.api.deleteCustomer(id).subscribe(() => this.loadCustomers());
    }
  }
}
