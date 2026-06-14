import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Loan, Copy, Customer } from '../../models';
import { DialogComponent } from '../../components/dialog/dialog.component';

@Component({
  selector: 'app-loan',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  template: `
    <div class="page-header">
      <h1>Loans</h1>
      <button class="btn btn-primary" (click)="openCreateDialog()">
        <span>+</span> Add Loan
      </button>
    </div>

    <div class="glass-panel table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Copy ID</th>
            <th>Customer ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let loan of loans">
            <td>{{ loan.id }}</td>
            <td>{{ loan.copyId }}</td>
            <td>{{ loan.customerId }}</td>
            <td>
              <button class="btn-icon" (click)="openEditDialog(loan)">✏️</button>
              <button class="btn-icon" (click)="deleteLoan(loan.id!)" style="color: var(--danger-color)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="loans.length === 0">
            <td colspan="4" style="text-align: center; color: var(--text-secondary)">No loans found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <app-dialog
      [isOpen]="isDialogOpen"
      [title]="dialogTitle"
      [isSaving]="isSaving"
      (close)="closeDialog()"
      (save)="saveLoan()">
      <div class="form-group">
        <label>Copy</label>
        <select class="form-control" [(ngModel)]="currentLoan.copyId">
          <option *ngFor="let copy of copies" [ngValue]="copy.id">Copy #{{ copy.id }} (Book: {{ copy.bookId }})</option>
        </select>
      </div>
      <div class="form-group">
        <label>Customer</label>
        <select class="form-control" [(ngModel)]="currentLoan.customerId">
          <option *ngFor="let customer of customers" [ngValue]="customer.id">{{ customer.name }}</option>
        </select>
      </div>
    </app-dialog>
  `
})
export class LoanComponent implements OnInit {
  private api = inject(ApiService);

  loans: Loan[] = [];
  copies: Copy[] = [];
  customers: Customer[] = [];
  
  isDialogOpen = false;
  dialogTitle = '';
  isSaving = false;
  isEditing = false;
  currentLoan: Loan = { copyId: 0, customerId: 0 };

  ngOnInit() {
    this.loadLoans();
    this.api.getCopies().subscribe(data => this.copies = data);
    this.api.getCustomers().subscribe(data => this.customers = data);
  }

  loadLoans() {
    this.api.getLoans().subscribe(data => this.loans = data);
  }

  openCreateDialog() {
    this.isEditing = false;
    this.dialogTitle = 'Add Loan';
    this.currentLoan = { 
      copyId: this.copies.length > 0 ? this.copies[0].id! : 0, 
      customerId: this.customers.length > 0 ? this.customers[0].id! : 0 
    };
    this.isDialogOpen = true;
  }

  openEditDialog(loan: Loan) {
    this.isEditing = true;
    this.dialogTitle = 'Edit Loan';
    this.currentLoan = { ...loan };
    this.isDialogOpen = true;
  }

  closeDialog() {
    this.isDialogOpen = false;
  }

  saveLoan() {
    this.isSaving = true;
    if (this.isEditing && this.currentLoan.id) {
      this.api.updateLoan(this.currentLoan.id, this.currentLoan).subscribe({
        next: () => {
          this.loadLoans();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.api.createLoan(this.currentLoan).subscribe({
        next: () => {
          this.loadLoans();
          this.closeDialog();
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  deleteLoan(id: number) {
    if (confirm('Are you sure you want to delete this loan?')) {
      this.api.deleteLoan(id).subscribe(() => this.loadLoans());
    }
  }
}
