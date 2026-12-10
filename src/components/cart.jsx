
import { Link } from "react-router-dom";

export const Cart = ({ cartItems, setCartItems }) => {

    // INCREASE QUANTITY
    const increaseQuantity = (id) => {

        const updatedCart = cartItems.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        setCartItems(updatedCart);
    };


    // DECREASE QUANTITY
    const decreaseQuantity = (id) => {

        const updatedCart = cartItems.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        ).filter(item => item.quantity > 0);

        setCartItems(updatedCart);
    };


    // REMOVE PRODUCT
    const removeProduct = (id) => {

        const updatedCart = cartItems.filter(
            item => item.id !== id
        );

        setCartItems(updatedCart);
    };


    // CLEAR CART
    const clearCart = () => {
        setCartItems([]);
    };


    // TOTAL PRICE
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );


    // TOTAL QUANTITY
    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    return (

        <div className="cart-container">

            <h1 className="cart-title">
                🛒 My Shopping Cart
            </h1>

            {cartItems.length === 0 ? (

                // EMPTY CART
                <div className="empty-cart">

                    <h2>Your Cart is Empty!</h2>

                    <p>
                        Looks like you haven't added
                        any products yet.
                    </p>

                    <Link to="/" className="shop-btn">
                        Continue Shopping
                    </Link>

                </div>

            ) : (

                <>

                    {/* CART TABLE */}
                    <div className="cart-table-wrapper">

                        <table className="cart-table">

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {cartItems.map(item => (

                                    <tr key={item.id}>

                                        <td className="cart-product">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />

                                            <span>{item.title}</span>

                                        </td>

                                        <td>
                                            ${item.price.toFixed(2)}
                                        </td>

                                        <td>

                                            <div className="quantity-control">

                                                <button
                                                    onClick={() =>
                                                        decreaseQuantity(item.id)
                                                    }
                                                >
                                                    −
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    onClick={() =>
                                                        increaseQuantity(item.id)
                                                    }
                                                >
                                                    +
                                                </button>

                                            </div>

                                        </td>

                                        <td>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>

                                        <td>

                                            <button
                                                className="remove-btn"
                                                onClick={() =>
                                                    removeProduct(item.id)
                                                }
                                            >
                                                Remove
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>


                    {/* CART SUMMARY */}
                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <p>
                            Total Products:
                            <strong>{totalQuantity}</strong>
                        </p>

                        <p>
                            Different Items:
                            <strong>{cartItems.length}</strong>
                        </p>

                        <h3>
                            Total Amount:
                            <span>${totalPrice.toFixed(2)}</span>
                        </h3>

                        <button
                            className="clear-btn"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>

                        <button
                            className="checkout-btn"
                            onClick={() =>
                                alert("Checkout is a demo. Payment is not connected yet.")
                            }
                        >
                            Proceed to Checkout
                        </button>

                        <Link to="/" className="continue-link">
                            ← Continue Shopping
                        </Link>

                    </div>

                </>

            )}

        </div>

    );

};
