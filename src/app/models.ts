export interface Book {
  isbn?: number;
  title: string;
  authorId: number;
}

export interface Library {
  id?: number;
  name: string;
  address: string;
  city: string;
  postalCode: number;
}

export interface Author {
  id?: number;
  name: string;
  email: string;
  phoneNumber: string;
}

export interface Customer {
  id?: number;
  name: string;
  phoneNumber: string;
}

export interface Copy {
  id?: number;
  bookId: number;
  libraryId: number;
}

export interface Loan {
  id?: number;
  copyId: number;
  customerId: number;
}
