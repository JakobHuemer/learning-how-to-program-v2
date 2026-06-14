import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Apollo, gql } from 'apollo-angular';
import { Author, Book, Copy, Customer, Library, Loan } from '../models';
import {
  CREATE_AUTHOR,
  CREATE_CUSTOMER,
  CREATE_LIBRARY,
  DELETE_AUTHOR,
  DELETE_CUSTOMER,
  DELETE_LIBRARY,
  GET_AUTHORS,
  GET_CUSTOMERS,
  GET_LIBRARIES,
  UPDATE_AUTHOR,
  UPDATE_CUSTOMER,
  UPDATE_LIBRARY,
} from '../graphql.queries';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = '/api';
  private apollo = inject(Apollo);

  constructor(private http: HttpClient) {
  }

  // Book (REST)
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${ this.apiUrl }/book`);
  }

  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${ this.apiUrl }/book/${ id }`);
  }

  createBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${ this.apiUrl }/book`, book);
  }

  updateBook(id: number, book: Book): Observable<Book> {
    return this.http.put<Book>(`${ this.apiUrl }/book/${ id }`, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${ this.apiUrl }/book/${ id }`);
  }

  // Library (GraphQL)
  getLibraries(): Observable<Library[]> {
    this.apollo.query<any>({query: gql``}).pipe(r => console.log(r));
    return this.apollo.watchQuery<any>({ query: gql`
      query deimutter(
    ` }).valueChanges.pipe(map(result => result.data.allLibraries));

  }

  createLibrary(library: Library): Observable<Library> {
    return this.apollo.mutate<any>({
      mutation: CREATE_LIBRARY,
      variables: { library },
    }).pipe(map(result => result.data?.createLibrary));
  }

  updateLibrary(id: number, library: Library): Observable<Library> {
    return this.apollo.mutate<any>({
      mutation: UPDATE_LIBRARY,
      variables: { id, library },
    }).pipe(map(result => result.data?.updateLibrary));
  }

  deleteLibrary(id: number): Observable<void> {
    return this.apollo.mutate<any>({ mutation: DELETE_LIBRARY, variables: { id } }).pipe(map(() => void 0));
  }

  // Author (GraphQL)
  getAuthors(): Observable<Author[]> {
    return this.apollo.watchQuery<any>({ query: GET_AUTHORS }).valueChanges.pipe(map(result => result.data.allAuthors));
  }

  createAuthor(author: Author): Observable<Author> {
    return this.apollo.mutate<any>({
      mutation: CREATE_AUTHOR,
      variables: { author },
    }).pipe(map(result => result.data?.createAuthor));
  }

  updateAuthor(id: number, author: Author): Observable<Author> {
    return this.apollo.mutate<any>({
      mutation: UPDATE_AUTHOR,
      variables: { id, author },
    }).pipe(map(result => result.data?.updateAuthor));
  }

  deleteAuthor(id: number): Observable<void> {
    return this.apollo.mutate<any>({ mutation: DELETE_AUTHOR, variables: { id } }).pipe(map(() => void 0));
  }

  // Customer (GraphQL)
  getCustomers(): Observable<Customer[]> {
    return this.apollo.watchQuery<any>({ query: GET_CUSTOMERS }).valueChanges.pipe(map(result => result.data.allCustomers));
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.apollo.mutate<any>({
      mutation: CREATE_CUSTOMER,
      variables: { customer },
    }).pipe(map(result => result.data?.createCustomer));
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.apollo.mutate<any>({
      mutation: UPDATE_CUSTOMER,
      variables: { id, customer },
    }).pipe(map(result => result.data?.updateCustomer));
  }

  deleteCustomer(id: number): Observable<void> {
    return this.apollo.mutate<any>({ mutation: DELETE_CUSTOMER, variables: { id } }).pipe(map(() => void 0));
  }

  // Copy (REST)
  getCopies(): Observable<Copy[]> {
    return this.http.get<Copy[]>(`${ this.apiUrl }/copy`);
  }

  getCopy(id: number): Observable<Copy> {
    return this.http.get<Copy>(`${ this.apiUrl }/copy/${ id }`);
  }

  createCopy(copy: Copy): Observable<Copy> {
    return this.http.post<Copy>(`${ this.apiUrl }/copy`, copy);
  }

  updateCopy(id: number, copy: Copy): Observable<Copy> {
    return this.http.put<Copy>(`${ this.apiUrl }/copy/${ id }`, copy);
  }

  deleteCopy(id: number): Observable<void> {
    return this.http.delete<void>(`${ this.apiUrl }/copy/${ id }`);
  }

  // Loan (REST)
  getLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${ this.apiUrl }/loan`);
  }

  getLoan(id: number): Observable<Loan> {
    return this.http.get<Loan>(`${ this.apiUrl }/loan/${ id }`);
  }

  createLoan(loan: Loan): Observable<Loan> {
    return this.http.post<Loan>(`${ this.apiUrl }/loan`, loan);
  }

  updateLoan(id: number, loan: Loan): Observable<Loan> {
    return this.http.put<Loan>(`${ this.apiUrl }/loan/${ id }`, loan);
  }

  deleteLoan(id: number): Observable<void> {
    return this.http.delete<void>(`${ this.apiUrl }/loan/${ id }`);
  }
}
