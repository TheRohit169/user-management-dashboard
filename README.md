# User Management Dashboard

A responsive **User Management Dashboard** built with **React**, **Vite**, and **Axios**. The application allows users to view, search, filter, sort, add, edit, and delete user records using the JSONPlaceholder REST API.

## Live Demo

**Live Application:** https://user-management-dashboard-liart-ten.vercel.app/

**GitHub Repository:** https://github.com/TheRohit169/user-management-dashboard

---

# Project Overview

This project was developed as part of the Tacnique Frontend Assignment.

The application fetches user data from the JSONPlaceholder `/users` endpoint and displays it in a responsive dashboard with complete client-side CRUD functionality.

Although JSONPlaceholder does not permanently store data, the application updates the local React state so users can experience complete Create, Read, Update, and Delete operations.

---

# Features

* View all users
* Add a new user
* Edit existing users
* Delete users with confirmation
* Search users by first name, last name and email
* Filter users by first name, last name, email and department
* Sort users by multiple columns
* Pagination (10 / 25 / 50 / 100 rows)
* Responsive design
* Form validation
* API error handling
* Loading indicator

---

# Tech Stack

* React
* Vite
* JavaScript (ES6+)
* Axios
* HTML5
* CSS3

---

# Installation

```bash
git clone <repository-url>
cd user-management-dashboard
npm install
```

---

# Run the Project

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

# Folder Structure

```
src
├── api
│   └── userService.js
├── components
│   ├── ConfirmDelete.jsx
│   ├── ErrorBanner.jsx
│   ├── FilterPopup.jsx
│   ├── Header.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── SearchBar.jsx
│   ├── UserForm.jsx
│   ├── UserRow.jsx
│   └── UserTable.jsx
├── hooks
│   └── useUsers.js
├── styles
│   └── index.css
├── utils
│   ├── constants.js
│   ├── helpers.js
│   └── validators.js
├── App.jsx
└── main.jsx
```

---

# Libraries Used

* React
* Axios
* Vite

---

# Engineering Assumptions

JSONPlaceholder does not provide all the fields required in the assignment, so the following assumptions were made:

* The `name` field is split into **First Name** and **Last Name**.
* Since the API has no **Department** field, a department is assigned from a fixed list based on the user's ID.
* JSONPlaceholder does not permanently save POST, PUT, or DELETE requests. Therefore, the application updates the local React state after successful API responses to simulate persistent CRUD operations.

---

# Challenges Faced

* JSONPlaceholder is a mock API and does not persist changes.
* Mapping API data to the required dashboard format.
* Keeping search, filter, sorting, and pagination synchronized after CRUD operations.
* Building a responsive table layout for smaller screens.

---

# Future Improvements

* Connect the application to a real backend with database support.
* Add authentication and role-based access control.
* Add debounce for search.
* Improve accessibility.
* Add unit and integration tests.
* Add export functionality (CSV/PDF).
* Add dark mode.

---

# Author

**Rohit Ghogale**

Frontend Developer

GitHub: https://github.com/TheRohit169
