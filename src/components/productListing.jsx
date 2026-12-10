
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import loadimg3 from "../assets/loadimg3.gif";

export const ProductListing = () => {

    const [products, setProducts] = useState([]);
    const [load, setLoad] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");
    const [wishlist, setWishlist] = useState([]);

    const params = useParams();

    // FETCH PRODUCTS
    useEffect(() => {

        const controller = new AbortController();

        const fetchProducts = async () => {

            setLoad(true);
            setError("");
            setProducts([]);

            try {

                let url;

                if (params.category) {

                    url = `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`;

                } else {

                    url = "https://fakestoreapi.com/products";
                }

                const response = await fetch(url, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Unable to fetch products");
                }

                const data = await response.json();

                setProducts(data);

            } catch (err) {

                if (err.name !== "AbortError") {
                    setError("Something went wrong. Please try again!");
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoad(false);
                }
            }
        };

        fetchProducts();

        return () => controller.abort();

    }, [params.category]);


    // WISHLIST FUNCTION
    const toggleWishlist = (id) => {

        if (wishlist.includes(id)) {

            setWishlist(wishlist.filter(item => item !== id));

        } else {

            setWishlist([...wishlist, id]);

        }
    };


    // SEARCH AND SORT PRODUCTS
    let filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    } else if (sort === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    } else if (sort === "rating") {

        filteredProducts.sort(
            (a, b) => b.rating.rate - a.rating.rate
        );

    }


    return (

        <div className="listing-container">

            {/* PAGE HEADING */}
            <div className="listing-heading">

                <h2>
                    {params.category
                        ? params.category.toUpperCase()
                        : "Discover Our Products"}
                </h2>

                <p>
                    Find everything you need in one place!
                </p>

            </div>


            {/* SEARCH AND SORT */}
            <div className="listing-controls">

                <input
                    type="text"
                    placeholder="🔍 Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="product-search"
                />

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="sort-select"
                >

                    <option value="default">Sort Products</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>

                </select>

            </div>


            {/* PRODUCT COUNT */}
            <p className="product-count">
                {filteredProducts.length} Products Found
            </p>


            {/* LOADING */}
            {load && (

                <div className="loading">

                    <img src={loadimg3} alt="Loading..." />

                    <p>Loading Products...</p>

                </div>

            )}


            {/* ERROR */}
            {error && !load && (

                <p className="error-message">{error}</p>

            )}


            {/* PRODUCT GALLERY */}
            {!load && !error && (

                <section id="gallary">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map(product => (

                            <div className="product-card" key={product.id}>

                                {/* WISHLIST */}
                                <button
                                    className={`wishlist-btn ${
                                        wishlist.includes(product.id)
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() => toggleWishlist(product.id)}
                                    aria-label="Toggle wishlist"
                                >
                                    {wishlist.includes(product.id) ? "♥" : "♡"}
                                </button>


                                {/* PRODUCT IMAGE */}
                                <Link
                                    to={`/product/${product.id}`}
                                    className="product-image-link"
                                >

                                    <img
                                        src={product.image}
                                        alt={product.title}
                                    />

                                </Link>


                                {/* PRODUCT INFORMATION */}
                                <p className="product-category">
                                    {product.category}
                                </p>

                                <h3>{product.title}</h3>

                                <p className="rating">
                                    ⭐ {product.rating?.rate || "N/A"}
                                    <span>
                                        ({product.rating?.count || 0} reviews)
                                    </span>
                                </p>

                                <p className="product-price">
                                    ₹{product.price.toFixed(2)}
                                </p>


                                {/* VIEW DETAILS */}
                                <Link
                                    to={`/product/${product.id}`}
                                    className="cart-btn"
                                >
                                    View Details
                                </Link>

                            </div>

                        ))

                    ) : (

                        <p className="empty-message">
                            No products found!
                        </p>

                    )}

                </section>

            )}

        </div>

    );

};
