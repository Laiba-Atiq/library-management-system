# Online Library Management System

A full-stack **Online Library Management System** developed as a **4th Semester Database Systems project**. The project simulates real-world library operations while enforcing business rules, maintaining data integrity, and providing an interactive user experience.

---

## 📌 Table of Contents

* <a href="#overview">Overview</a>
* <a href="#demo">Demo</a>
* <a href="#features">Features</a>
* <a href="#database-design">Database Design</a>
* <a href="#folder-structure">Folder Structure</a>
* <a href="#requirements">Requirements</a>
* <a href="#how-to-run">How to Run</a>
* <a href="#sample-data">Sample Data</a>

---

## <h2 id="overview">📖 Overview</h2>

This project was developed to model the workflow of a modern library system beyond simply storing books and users.

The system implements borrowing policies, reservation handling, fine tracking, reviews, notifications, and administrative management while preserving consistency through database constraints and normalization techniques.

The project demonstrates:

* Database schema design
* BCNF normalization and decomposition
* SQL constraints and business rules
* REST API development
* Authentication and authorization
* Full-stack application development
* Responsive UI design

---

## <h2 id="demo">🎬 Demo</h2>



https://github.com/user-attachments/assets/ac57bbec-1e1b-40f8-8a22-0e8488fcfd80



---

## <h2 id="features">✨ Features</h2>

### 🔐 Authentication & Authorization

* Secure authentication system
* Role-based access control
* Separate permissions for members and administrators

### 📚 Book Management

* Browse available books
* Search and filtering
* Category-based organization
* Book details and availability tracking

### 📖 Borrowing System

* Borrow books
* Return books
* Reservation handling
* Lost book reporting
* Overdue tracking

### 💰 Fine Management

* Fine calculation
* Payment status management
* Overdue penalties

### ⭐ Reviews & Ratings

* Users can review books
* Ratings system
* Community feedback mechanism

### 🔔 Notifications

Automated notifications for:

* Due dates
* Overdue books
* Reservation availability

### 🎨 User Experience

* Toggleable themes

  * 📚 Library Theme
  * 🚀 Space Theme

* Theme preferences stored locally

* Responsive interface

### 📝 Audit Logs

* Action history tracking
* Important transaction logging
* Administrative monitoring

---

## <h2 id="database-design">🗄 Database Design</h2>

The database was designed to maintain integrity and reduce redundancy through:

* Primary Keys
* Foreign Keys
* CHECK constraints
* Unique constraints
* Business rule enforcement
* Schema normalization
* Decomposition up to **Boyce-Codd Normal Form (BCNF)**

---

## <h2 id="folder-structure">📁 Folder Structure</h2>

```text
Library-System/

├── FrontEnd/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   └── themes/
│
├── BackEnd/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── config/
│   └── index.js
│
├── database/
│   ├── schema.sql
│   ├── sample_data.sql
│   └── normalization_docs/
│
├── screenshots/
├── README.md
```

---

## <h2 id="requirements">⚙ Requirements</h2>

Frontend

* React
* React Router
* Context API

Backend

* Node.js
* Express.js

Database

* MySQL

Additional Tools

* npm
* Git

---

## <h2 id="how-to-run">🚀 How to Run</h2>

Clone the repository

```bash
git clone <repository-link>
```

Frontend

```bash
cd FrontEnd
npm install
npm run dev
```

Backend

```bash
cd BackEnd
npm install
node index.js
```

Database

Import the SQL scripts into MySQL.

Configure database credentials in:

```text
BackEnd/config/db.js
```

---

## <h2 id="sample-data">📂 Sample Data</h2>

The repository includes sample records to demonstrate:

* Books
* Categories
* Users
* Borrowing transactions
* Reservations
* Reviews
* Notifications
* Fine records

---


```
