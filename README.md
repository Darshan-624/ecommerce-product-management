# E-Commerce Product Management System

A full-stack E-Commerce Product Management application built using **Spring Boot, Spring Data JPA, MySQL, React, and Vite**. The application allows users to browse products, search and filter products, manage a shopping cart and wishlist, and perform product management operations.

## 🚀 Features

### Backend
- RESTful APIs using Spring Boot.
- CRUD operations for products.
- Product image upload and retrieval.
- Search products by keyword.
- Filter products by category.
- MySQL database integration using Spring Data JPA.
- Input validation and global exception handling.
- Multipart file upload support.

### Frontend
- Responsive React-based user interface.
- Display and browse available products.
- Search, filter, and sort products.
- Product details page.
- Add, edit, and delete products.
- Product image upload and display.
- Shopping cart with quantity management.
- Wishlist functionality.
- Light and dark mode.
- Persistent cart, wishlist, and theme preferences using localStorage.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Java, Spring Boot |
| ORM | Spring Data JPA, Hibernate |
| Database | MySQL |
| API | REST API |
| HTTP Client | Axios |
| Routing | React Router DOM |
| Tools | Postman, Git, GitHub, VS Code, Spring Tool Suite |

## 📁 Project Structure

```text
ecommerce-product-management/
│
├── backend/
│   └── ecommerce-backend/
│       ├── src/
│       ├── pom.xml
│       └── ...
│
├── frontend/
│   └── ecommerce/
│       ├── public/
│       ├── src/
│       │   ├── api/
│       │   ├── components/
│       │   ├── context/
│       │   ├── pages/
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── index.css
│       ├── package.json
│       └── ...
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Java 21 or compatible JDK
- Maven
- MySQL 8
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Darshan-624/ecommerce-product-management.git
```

Navigate into the project:

```bash
cd ecommerce-product-management
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend/ecommerce-backend
```

Create a MySQL database:

```sql
CREATE DATABASE ecommerce_db;
```

Configure your database credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set the `DB_PASSWORD` environment variable to your MySQL password before running the application.

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend/ecommerce
```

Install dependencies:

```bash
npm install
```

Install the required packages if they are not already included:

```bash
npm install axios react-router-dom
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## 🔗 REST API Endpoints

Base URL: `http://localhost:8080`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/product/{id}` | Retrieve a product by ID |
| POST | `/api/product` | Add a new product |
| PUT | `/api/product/{id}` | Update an existing product |
| DELETE | `/api/product/{id}` | Delete a product |
| POST | `/api/product/with-image` | Add a product with an image |
| GET | `/api/product/{id}/image` | Retrieve a product image |
| PUT | `/api/product/{id}/with-image` | Update a product with an image |
| GET | `/api/products/search?keyword={keyword}` | Search products |
| GET | `/api/products/category/{category}` | Filter products by category |

## 🗄️ Database

The application uses **MySQL** to store product information.

Product details include:

- Product ID
- Product Name
- Description
- Brand
- Price
- Category
- Release Date
- Availability
- Quantity
- Image Name
- Image Type
- Image Data

Spring Data JPA and Hibernate are used for database operations and entity management.

## 🧪 API Testing

Backend REST APIs can be tested using **Postman**.

You can test product creation, retrieval, updating, deletion, searching, category filtering, and image upload operations.

## 🔮 Future Enhancements

- User registration and authentication.
- Spring Security with JWT authentication.
- Admin and customer roles.
- Order management.
- Payment gateway integration.
- Product reviews and ratings.
- Deployment with a cloud database.

## 👨‍💻 Author

**Darshan K**

- GitHub: [Darshan-624](https://github.com/Darshan-624)

---

⭐ If you find this project useful, consider giving the repository a star!
