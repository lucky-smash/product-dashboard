# 🛒 Product Management Dashboard

A simple **frontend-only product management application** built using **React**.  
This project focuses on core frontend concepts such as state management, form handling, validation, search with debounce, view toggling, and pagination — all implemented **without any backend**.

---

## 🚀 Features

### 📦 Product Listing
- Displays products stored in memory
- Supports:
  - Grid View
  - Table View
- Toggle option to switch between views

---

### 🔍 Search with Debounce
- Search products by:
  - Name
  - Category
- Real-time search with **500ms debounce**
- Improves performance by reducing unnecessary filtering while typing

---

### ➕ Add Product
- Add new products using a controlled form
- Fields:
  - Name *(required)*
  - Price *(required, number)*
  - Category *(required)*
  - Stock *(optional)*
  - Description *(optional)*

---

### ✏️ Edit Product
- Edit existing products using the **same form**
- Form fields are pre-filled while editing
- Updates product data immutably

---

### ✅ Basic Form Validation
- Required field validation
- Price validation (must be a valid number)
- Inline error messages displayed below inputs
- Form submission blocked until errors are resolved

---

### 📄 Pagination
- Paginated product list
- Fixed page size
- Works correctly with search and view toggle

---

## 🧠 Technical Highlights

- React Hooks:
  - `useState`
  - `useEffect`
- Controlled form components
- Immutable state updates
- Single source of truth for product data
- Reusable form for both Add and Edit operations
- No backend or API integration

---

## 🗂️ Project Structure
src/
├── component/
│ ├── ProductForm.jsx
│ ├── ProductGrid.jsx
│ ├── ProductTable.jsx
│ ├── ProductCard.jsx
│ ├── Pagination.jsx
│ └── SearchBar.jsx
├── data/
│ └── initialProducts.js
├── App.jsx
├── main.jsx
└── index.css



---

## ⚙️ Tech Stack

- React
- JavaScript (ES6+)
- HTML5
- CSS / Tailwind CSS
- Vite

---

## 🧪 Data Handling

- All product data is stored and managed **in memory**
- No backend or database is used
- Add and Edit operations update React state directly

---

## 🧩 Design Decisions

- A single reusable form handles both Add and Edit functionality
- Validation logic is separated from submission logic
- Debounced search improves user experience
- Pagination logic is kept reusable and independent

---

## 📝 How to Run Locally

```bash
npm install
npm run dev


📌 Notes

-This project was built as part of a frontend assignment

-Focus is on logic, clarity, and best practices rather than heavy styling

-Easily extendable with backend integration if required


🙌 Author

Lakshit Tyagi
Frontend Developer (React)
India


---

If you want next, I can:
- Shorten this for **resume project section**
- Rewrite it in **HR-friendly language**
- Or optimize it for **GitHub + interview reviewers**
