
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import loadimg3 from "../assets/loadimg3.gif";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    const [product, setProduct] = useState(null);
    const [load, setLoad] = useState(false);
    const [error, setError] = useState("");

    const params = useParams();

    // FETCH PRODUCT DETAILS
    useEffect(() => {

        const controller = new AbortController();

        const fetchProduct = async () => {

            setLoad(true);
            setError("");
            setProduct(null);

            try {

                const response = await fetch(
                    `https://fakestoreapi.com/products/${params.id}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data = await response.json();

                setProduct(data);

            } catch (err) {

                if (err.name !== "AbortError") {
                    setError("Unable to load product details.");
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoad(false);
                }
            }
        };

        fetchProduct();

        return () => controller.abort();

    }, [params.id]);


    // ADD TO CART
    const addToCart = () => {

        if (!product) return;

        const existingItem = cartItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            const updatedCart = cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

            setCartItems(updatedCart);

        } else {

            const newItem = {
                ...product,
                quantity: 1
            };

            setCartItems([...cartItems, newItem]);

        }
    };


    // CHECK CART QUANTITY
    const cartProduct = cartItems.find(
        item => item.id === Number(params.id)
    );

    return (

        <>

            {/* LOADING */}
            {load && (

                <div className="loading">

                    <img
                        src={loadimg3}
                        height="60"
                        width="60"
                        alt="Loading..."
                    />

                    <p>Loading Product Details...</p>

                </div>

            )}


            {/* ERROR */}
            {error && !load && (

                <div className="error-message">
                    {error}
                    <br />

                    <Link to="/" className="back-btn">
                        Back to Shopping
                    </Link>

                </div>

            )}


            {/* PRODUCT DETAILS */}
            {!load && !error && product && (

                <div className="pdetails">

                    {/* PRODUCT IMAGE */}
                    <div className="product-image">

                        <img
                            src={product.image}
                            alt={product.title}
                        />

                    </div>


                    {/* PRODUCT INFORMATION */}
                    <div className="product-info">

                        <p className="product-category">
                            {product.category}
                        </p>

                        <h1 className="title">
                            {product.title}
                        </h1>

                        <p className="rating">
                            ⭐ {product.rating?.rate || "N/A"} / 5
                        </p>

                        <p className="count">
                            {product.rating?.count || 0} Customer Reviews
                        </p>

                        <h2 className="price">
                            ${product.price?.toFixed(2)}
                        </h2>

                        <h3>Description</h3>

                        <p className="description">
                            {product.description}
                        </p>


                        {/* CART STATUS */}
                        {cartProduct && (

                            <p className="cart-status">
                                Already in cart: {cartProduct.quantity}
                            </p>

                        )}


                        {/* ADD TO CART */}
                        <button
                            className="cart-btn"
                            onClick={addToCart}
                        >
                            🛒 Add to Cart
                        </button>


                        {/* BACK BUTTON */}
                        <br />

                        <Link to="/" className="back-btn">
                            ← Continue Shopping
                        </Link>

                    </div>

                </div>

            )}

        </>

    );
};
