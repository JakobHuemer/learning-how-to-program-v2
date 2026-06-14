import { Routes } from '@angular/router';
import { AuthorComponent } from './pages/author/author.component';
import { BookComponent } from './pages/book/book.component';
import { LibraryComponent } from './pages/library/library.component';
import { CustomerComponent } from './pages/customer/customer.component';
import { CopyComponent } from './pages/copy/copy.component';
import { LoanComponent } from './pages/loan/loan.component';

export const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'authors', component: AuthorComponent },
  { path: 'books', component: BookComponent },
  { path: 'libraries', component: LibraryComponent },
  { path: 'customers', component: CustomerComponent },
  { path: 'copies', component: CopyComponent },
  { path: 'loans', component: LoanComponent }
];
