# StockPilot – MERN Inventory Management System

## Project Overview

StockPilot is a web-based inventory management application developed using the MERN stack. It helps users manage product records, track stock quantities, and monitor inventory value through a dashboard.

The application supports complete CRUD (Create, Read, Update, Delete) operations with server-side validation and MongoDB data storage.

## Features

- Add new products to the inventory.
- View all available products.
- Update existing product details.
- Delete products with confirmation.
- Prevent duplicate SKU entries.
- Validate product names, prices, and quantities.
- Display total product count.
- Calculate total stock quantity.
- Calculate total inventory value.
- Refresh inventory data.
- Display loading, success, and error messages.

## Technology Stack

**Frontend**

- React
- Vite
- JavaScript
- CSS
- Axios

**Backend**

- Node.js
- Express.js
- Mongoose

**Database**

- MongoDB Atlas

**Development Tools**

- Visual Studio Code
- Git and GitHub
- Code0

## Project Architecture

```text
StockPilot/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── productController.js
│   ├── middleware/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Krish123-prasa/StockPilot.git
cd StockPilot
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

### 4. Production build

From the client directory:

```bash
npm run build
```

## API Endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Description              |
| ------ | -------- | ------------------------ |
| POST   | `/`      | Create a product         |
| GET    | `/`      | Retrieve all products    |
| GET    | `/:id`   | Retrieve a product by ID |
| PUT    | `/:id`   | Update a product         |
| DELETE | `/:id`   | Delete a product         |

## Validation and Error Handling

The backend implements:

- Required-field validation.
- String-type validation.
- Non-negative price validation.
- Non-negative integer quantity validation.
- MongoDB ObjectId validation.
- Duplicate SKU detection.
- Appropriate HTTP status codes for validation failures and missing records.
- Error handling for database and server operations.

## Testing and Verification

The following operations were tested during development:

- Successfully created products.
- Retrieved products from MongoDB.
- Updated product prices and quantities.
- Deleted products.
- Rejected duplicate SKU values.
- Rejected fractional quantities.
- Rejected invalid product-name data.
- Verified successful frontend production build using `npm run build`.

## Code0 Usage and Development Activities

Code0 was used as an AI-assisted development and code-review tool during the project.

### Activity 1: Product Schema Review

**Task:** Reviewed the Mongoose Product schema.

**Code0 contribution:**

- Examined required fields and data types.
- Identified the distinction between a unique index and application-level validation.
- Highlighted quantity validation considerations.

**Independent verification:** Verified the schema and checked how duplicate SKU errors were handled by the backend.

### Activity 2: Backend Controller Review

**Task:** Reviewed the Express product controller.

**Code0 contribution:**

- Identified missing request-body and string-type validation.
- Recommended stricter MongoDB ObjectId validation.
- Reviewed CRUD operations and error handling.

**Independent implementation and verification:**

- Implemented request-body validation.
- Added string-type checks.
- Improved ObjectId validation.
- Tested valid product creation, duplicate SKU rejection, fractional quantity rejection, and invalid string data.

### Activity 3: React Frontend Review

**Task:** Reviewed the React dashboard and CRUD implementation.

**Code0 contribution:**

- Identified loading-state and refresh-handling improvements.
- Highlighted misleading empty-state behavior after failed requests.
- Recommended deletion progress handling and accessible form labels.
- Reviewed inventory calculations and API integration.

**Independent implementation and verification:**

- Improved loading and refreshing states.
- Added deletion progress handling.
- Added accessible labels.
- Improved error and success feedback.
- Verified the frontend using a production build.

**Note:** Code0 recommendations were reviewed before implementation. The developer independently verified the relevant findings and tested the resulting changes.

## Screenshots

## Screenshots

### 1. Main Dashboard
![StockPilot Dashboard](screenshots/01-dashboard.png)

### 2. Add Product
![Add Product](screenshots/02-add-product.png)

### 3. Update Product
![Update Product](screenshots/03-update-product.png)

### 4. Validation and Error Handling
![Validation](screenshots/04-validation.png)

## Future Enhancements

- Product search and filtering.
- Inventory pagination.
- Low-stock alerts.
- Product category management.
- User authentication and role-based access.
- Inventory reports and analytics.

## Author

Developed as a MERN Stack internship assignment.

## License

This project is available for educational and learning purposes.
