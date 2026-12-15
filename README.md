# StockPilot - Inventory Management System

## Project Overview

StockPilot is a MERN stack-based inventory management application that allows users to manage product records efficiently. It provides functionality to add, view, update, and delete products with server-side validation and MongoDB database storage.

## Features

- Add new products to the inventory.
- View all available products.
- Update existing product details.
- Delete products from the inventory.
- Prevent duplicate product SKUs.
- Validate product details before saving.
- Handle invalid requests and server errors.
- Display inventory statistics, including total products and stock quantity.
- Responsive dashboard interface.

## Technology Stack

| Technology    | Purpose                  |
| ------------- | ------------------------ |
| MongoDB Atlas | Cloud database           |
| Express.js    | Backend framework        |
| React.js      | Frontend library         |
| Node.js       | JavaScript runtime       |
| Mongoose      | MongoDB object modelling |
| Axios         | API communication        |
| CSS           | Frontend styling         |

## Project Structure

```text
StockPilot/
Ã¢â€â€š
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ client/
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ public/
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ src/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ services/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ api.js
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ App.jsx
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ App.css
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ main.jsx
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ index.css
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ package.json
Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ index.html
Ã¢â€â€š
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ server/
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ config/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ db.js
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ controllers/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ productController.js
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ models/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ Product.js
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ routes/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ productRoutes.js
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ .env.example
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ package.json
Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ server.js
Ã¢â€â€š
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ screenshots/
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ 01-dashboard.png
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ 02-add-product.png
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ 03-update-product.png
Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ 04-validation.png
Ã¢â€â€š
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ .gitignore
Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Krish123-prasa/StockPilot.git
cd StockPilot
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

The React application runs at the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Description                |
| ------ | -------- | -------------------------- |
| POST   | `/`      | Create a new product       |
| GET    | `/`      | Retrieve all products      |
| GET    | `/:id`   | Retrieve a product by ID   |
| PUT    | `/:id`   | Update an existing product |
| DELETE | `/:id`   | Delete a product           |

## Product Data Fields

| Field       | Description                  |
| ----------- | ---------------------------- |
| name        | Product name                 |
| sku         | Unique product identifier    |
| category    | Product category             |
| price       | Product price                |
| quantity    | Available stock quantity     |
| description | Optional product description |

## Validation and Error Handling

The application implements validation on the backend to maintain data integrity.

- Product name, SKU, and category are required.
- String fields must contain valid string values.
- Price must be a non-negative number.
- Quantity must be a non-negative integer.
- Duplicate SKUs are rejected.
- Invalid MongoDB ObjectIds are handled.
- Non-existent products return a 404 response.
- Invalid input returns an appropriate 400 response.
- Duplicate SKU conflicts return a 409 response.
- Unexpected server errors are handled with a 500 response.

## Testing and Verification

The following operations and validation scenarios were tested:

- Successfully created a product.
- Retrieved all products.
- Retrieved an individual product using its ID.
- Updated an existing product.
- Deleted a product.
- Verified duplicate SKU rejection.
- Verified rejection of fractional stock quantities.
- Verified rejection of invalid string field values.
- Verified successful frontend production build.

## Code0 AI-Assisted Development

Code0 was used as an AI-assisted development tool to review the application, identify potential issues, and improve code quality.

### Task 1: Product Schema Review

**Code0 Contribution:**

- Reviewed the Mongoose product schema.
- Identified considerations involving unique SKU indexes, default quantity values, and fractional stock quantities.

**Independent Verification and Outcome:**

- Reviewed the suggestions against the application requirements.
- Ensured quantity validation accepts only non-negative integers in the backend controller.
- Verified duplicate SKU handling through MongoDB duplicate-key error handling.

### Task 2: Backend Controller Review

**Code0 Contribution:**

- Reviewed product CRUD controller functions.
- Identified missing request-body validation and string type checks.
- Suggested improvements to MongoDB ObjectId validation and duplicate SKU error handling.

**Independent Verification and Outcome:**

- Implemented request-body and field-type validation.
- Improved product ID validation.
- Tested valid product creation, duplicate SKU rejection, fractional quantity rejection, and invalid field types.

### Task 3: Frontend Code Review

**Code0 Contribution:**

- Reviewed React state management and API handling.
- Identified improvements related to loading states, repeated delete requests, API response validation, error messages, and form accessibility.

**Independent Verification and Outcome:**

- Improved data-fetching state management using `useCallback`.
- Added loading and refreshing indicators.
- Added delete request handling to prevent repeated submissions.
- Improved form labels and API response validation.
- Verified the frontend using a production build.

## Screenshots

### 1. Main Dashboard

![StockPilot Dashboard](https://raw.githubusercontent.com/Krish123-prasa/StockPilot/main/screenshots/01-dashboard.png)

### 2. Add Product

![Add Product](https://raw.githubusercontent.com/Krish123-prasa/StockPilot/main/screenshots/02-add-product.png)

### 3. Update Product

![Update Product](https://raw.githubusercontent.com/Krish123-prasa/StockPilot/main/screenshots/03-update-product.png)

### 4. Validation and Error Handling

![Validation](https://raw.githubusercontent.com/Krish123-prasa/StockPilot/main/screenshots/04-validation.png)

## Future Enhancements

- User authentication and authorization.
- Product search and filtering.
- Low-stock alerts.
- Inventory analytics and reporting.

## Author

**Krishna Prasanna**

GitHub: [Krish123-prasa](https://github.com/Krish123-prasa)

## License

This project was developed as part of a MERN Stack Internship assignment.
