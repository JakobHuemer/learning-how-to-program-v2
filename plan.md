# Frontend Development Plan & Todo List

## Objective
Build a dynamic, visually stunning frontend in Angular (learning-how-to-program-v2) that connects to the Quarkus backend (learning-how-to-program). The application will include reusable create, edit, and delete dialogues and a normal hierarchical navigation structure.

## Entities
The backend contains endpoints for:
- Book
- Library
- Loan
- Author
- Customer
- Copy

## Task Breakdown

### 1. Planning & Setup
- [x] Create `plan.md` to track progress.
- [x] Inspect backend DTOs to define TypeScript interfaces.
- [x] Set up global CSS (variables, modern typography, gradients, glassmorphism, animations).

### 2. Core Components & Services
- [x] Create HTTP services for each entity (Book, Library, Loan, Author, Customer, Copy).
- [x] Create a reusable generic Dialog component for Create/Edit/Delete actions.
- [x] Create a Layout component with a Sidebar/Navbar for hierarchical navigation.

### 3. Entity Pages (Views)
- [x] **Author Page**: List, create, edit, and delete authors.
- [x] **Book Page**: List, create, edit, and delete books.
- [x] **Library Page**: List, create, edit, and delete libraries.
- [x] **Customer Page**: List, create, edit, and delete customers.
- [x] **Copy Page**: List, create, edit, and delete copies.
- [x] **Loan Page**: List, create, edit, and delete loans.

### 4. Polish & Design
- [x] Apply "WOW factor" design principles (rich aesthetics, modern fonts, dynamic hover states).
- [x] Ensure responsiveness across all pages.
- [x] Connect services and ensure data flows correctly with dialogues.
