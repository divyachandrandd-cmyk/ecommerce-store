
import { useState, useEffect } from 'react';
import './App.css';

import {
    BrowserRouter,
    Link,
    Route,
    Routes,
    NavLink
} from 'react-router-dom';

import { ProductListing } from './components/productListing';
import { ProductDetails } from './components/productDetails';
import { Cart } from './components/cart';

function App() {

    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    // FETCH PRODUCT CATEGORIES
    useEffect(() => {

        fetch("https://fakestoreapi.com/products/categories")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch categories");
                }
                return response.json();
            })
            .then(data => setCategories(data))
            .catch(error => console.log("Category Error:", error));

    }, []);

    // CALCULATE TOTAL CART QUANTITY
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    return (

        <BrowserRouter>

            {/* HEADER */}
            <header className="main-header">

                <div className="header-content">

                    <Link to="/" className="logo">
                        🛍️ BlueCart
                    </Link>

                    <p className="tagline">
                        Your Everyday Shopping Destination
                    </p>

                    <div className="header-actions">

                        <Link to="/" className="home-link">
                            Home
                        </Link>

                        <Link to="/cart" className="cart-link">
                            🛒 Cart ({cartCount})
                        </Link>

                    </div>

                </div>

            </header>


            {/* NAVIGATION */}
            <nav className="navbar">

                <NavLink to="/" end>
                    All Products
                </NavLink>

                {categories.map(category => (

                    <NavLink
                        key={category}
                        to={`/categories/${encodeURIComponent(category)}`}
                    >
                        {category.toUpperCase()}
                    </NavLink>

                ))}

            </nav>


            {/* MAIN CONTENT */}
            <main className="page-container">

                <Routes>

                    {/* HOME PAGE */}
                    <Route
                        path="/"
                        element={<ProductListing />}
                    />


                    {/* CATEGORY PAGE */}
                    <Route
                        path="/categories/:category"
                        element={<ProductListing />}
                    />


                    {/* PRODUCT DETAILS PAGE */}
                    <Route
                        path="/product/:id"
                        element={
                            <ProductDetails
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />


                    {/* SHOPPING CART PAGE */}
                    <Route
                        path="/cart"
                        element={
                            <Cart
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                </Routes>

            </main>


            {/* FOOTER */}
            <footer className="main-footer">

                <h2>BlueCart 🛍️</h2>

                <p>
                    Your Everyday Shopping Destination
                </p>

                <p>
                    Shop Smart. Shop Happy.
                </p>

                <p className="copyright">
                    © 2026 BlueCart. All Rights Reserved.
                </p>

            </footer>

        </BrowserRouter>

    );
}

export default App;
