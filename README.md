# 🛍️ E-Commerce Storefront – React

## 📌 Project Overview

The E-Commerce Storefront is a responsive online shopping application developed using React.js. It allows users to browse products, search for products, filter by category, view product details and manage their shopping cart.

The application uses the **Fake Store API** to fetch real product information dynamically.

This project is developed as part of **Milestone Project 2**.

## ✨ Features

- **Product Listing:** Display products fetched from the Fake Store API.
- **Product Details:** View complete product information, including description, price, category and rating.
- **Search Products:** Search products by title.
- **Category Filter:** Filter products based on categories.
- **Sorting:** Sort products by price (low to high and high to low).
- **Shopping Cart:** Add and remove products from the cart.
- **Quantity Management:** Increase or decrease product quantities.
- **Cart Total:** Automatically calculate item totals and grand total.
- **Cart Badge:** Display the total number of items in the navigation bar.
- **Local Storage:** Preserve cart items after refreshing the page.
- **Loading and Error States:** Display appropriate messages while fetching products or when an error occurs.
- **Responsive Design:** Works on mobile, tablet and desktop screens.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- React Hooks (useState, useEffect)
- Fake Store API
- Vite
- Git and GitHub

## 🌐 API Integration

This project uses the Fake Store API.

**Base URL:** https://fakestoreapi.com

API endpoints:

- GET `/products` – Fetch all products.
- GET `/products/:id` – Fetch a single product.
- GET `/products/categories` – Fetch all categories.
- GET `/products/category/:categoryName` – Fetch products by category.

## 📂 Project Structure

```text
ecommerce-store/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*Note: The folder structure may be updated according to the actual project implementation.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd ecommerce-store
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 📸 Screenshots

### Desktop View

Add your desktop screenshot here.

```text
![Desktop View](screenshots/desktop.png)
```

### Mobile View

Add your mobile screenshot here.

```text
![Mobile View](screenshots/mobile.png)
```

## 🚀 Live Demo

**Live Website:** YOUR_DEPLOYED_WEBSITE_URL

## 📁 GitHub Repository

**GitHub Link:** YOUR_GITHUB_REPOSITORY_URL

## 🤖 AI Usage Declaration

AI tools were used as learning and development assistance during this project.

They helped with:
- Understanding React concepts and hooks.
- Debugging and fixing errors.
- Improving component structure.
- Understanding API integration.
- Learning responsive CSS.

All project code and functionality are reviewed and tested to understand the implementation.

## 🎯 Learning Outcomes

Through this project, I learned:

- Creating reusable React components.
- Passing data using props.
- Managing application state.
- Fetching API data using useEffect.
- Using React Router for navigation.
- Managing shared state using Context API.
- Implementing shopping cart functionality.
- Creating responsive web pages.
- Using Git and GitHub for version control.

## 👩‍💻 Developed By

**Name:** Divyadharshini C  
**Course:** Bachelor of Computer Applications (BCA)  
**Project:** Milestone Project 2 – E-Commerce Storefront

---

⭐ Thank you for visiting my project!