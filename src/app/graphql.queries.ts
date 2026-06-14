import { gql } from 'apollo-angular';

// Author Queries & Mutations
export const GET_AUTHORS = gql`
  query {
    allAuthors {
      id
      name
      email
      phoneNumber
    }
  }
`;

export const CREATE_AUTHOR = gql`
  mutation CreateAuthor($author: CreateAuthorInputInput!) {
    createAuthor(author: $author) {
      id
      name
      email
      phoneNumber
    }
  }
`;

export const UPDATE_AUTHOR = gql`
  mutation UpdateAuthor($id: BigInteger!, $author: CreateAuthorInputInput!) {
    updateAuthor(id: $id, author: $author) {
      id
      name
      email
      phoneNumber
    }
  }
`;

export const DELETE_AUTHOR = gql`
  mutation DeleteAuthor($id: BigInteger!) {
    deleteAuthor(id: $id)
  }
`;

// Customer Queries & Mutations
export const GET_CUSTOMERS = gql`
  query {
    allCustomers {
      id
      name
      phoneNumber
    }
  }
`;

export const CREATE_CUSTOMER = gql`
  mutation CreateCustomer($customer: CreateCustomerInputInput!) {
    createCustomer(customer: $customer) {
      id
      name
      phoneNumber
    }
  }
`;

export const UPDATE_CUSTOMER = gql`
  mutation UpdateCustomer($id: BigInteger!, $customer: CreateCustomerInputInput!) {
    updateCustomer(id: $id, customer: $customer) {
      id
      name
      phoneNumber
    }
  }
`;

export const DELETE_CUSTOMER = gql`
  mutation DeleteCustomer($id: BigInteger!) {
    deleteCustomer(id: $id)
  }
`;

// Library Queries & Mutations
export const GET_LIBRARIES = gql`
  query {
    allLibraries {
      id
      name
      address
      city
      postalCode
    }
  }
`;

export const CREATE_LIBRARY = gql`
  mutation CreateLibrary($library: CreateLibraryInputInput!) {
    createLibrary(library: $library) {
      id
      name
      address
      city
      postalCode
    }
  }
`;

export const UPDATE_LIBRARY = gql`
  mutation UpdateLibrary($id: BigInteger!, $library: CreateLibraryInputInput!) {
    updateLibrary(id: $id, library: $library) {
      id
      name
      address
      city
      postalCode
    }
  }
`;

export const DELETE_LIBRARY = gql`
  mutation DeleteLibrary($id: BigInteger!) {
    deleteLibrary(id: $id)
  }
`;
