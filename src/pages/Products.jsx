import axios from "axios";
import { Heart, Eye, ShoppingCart, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/products"
            );

            setProducts(res.data.data);
            setFilteredProducts(res.data.data);
        } catch (error) {
            console.log("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Search + Sort
    useEffect(() => {
        let result = [...products];

        // Search
        if (search.trim()) {
            result = result.filter((product) =>
                product.name
                    ?.toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        // Sort
        if (sort === "low") {
            result.sort((a, b) => a.price - b.price);
        }

        if (sort === "high") {
            result.sort((a, b) => b.price - a.price);
        }

        if (sort === "name") {
            result.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        setFilteredProducts(result);
    }, [search, sort, products]);

    const addToCart = async (id) => {
        try {
            await axios.post(
                `http://localhost:5000/carts/addtocart/${id}`
            );

            alert("Product added to cart!");
        } catch (error) {
            console.log("Add to cart error:", error);
        }
    };

    return (
        <section className="bg-slate-50 min-h-screen py-16">

            <div className="max-w-7xl mx-auto px-4">

                {/* ================= HEADER ================= */}
                <div className="text-center mb-12">

                    <p className="text-indigo-600 font-semibold uppercase tracking-wider">
                        Our Collection
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold mt-2">
                        All Products
                    </h1>

                    <p className="text-gray-500 mt-4">
                        Explore our complete collection of products
                    </p>

                </div>


                {/* ================= SEARCH & SORT ================= */}
                <div className="bg-white rounded-2xl shadow-sm p-4 mb-10">

                    <div className="flex flex-col md:flex-row gap-4 justify-between">

                        {/* Search */}
                        <div className="relative flex-1">

                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-indigo-500"
                            />

                        </div>


                        {/* Sort */}
                        <select
                            value={sort}
                            onChange={(e) =>
                                setSort(e.target.value)
                            }
                            className="border border-gray-200 rounded-xl px-5 py-3 outline-none focus:border-indigo-500"
                        >
                            <option value="default">
                                Sort By
                            </option>

                            <option value="low">
                                Price: Low to High
                            </option>

                            <option value="high">
                                Price: High to Low
                            </option>

                            <option value="name">
                                Name
                            </option>
                        </select>

                    </div>

                </div>


                {/* ================= PRODUCT COUNT ================= */}
                <div className="flex justify-between items-center mb-6">

                    <p className="text-gray-500">
                        Showing{" "}
                        <span className="font-semibold text-black">
                            {filteredProducts.length}
                        </span>{" "}
                        products
                    </p>

                </div>


                {/* ================= LOADING ================= */}
                {loading && (
                    <div className="text-center py-20">
                        <p className="text-gray-500">
                            Loading products...
                        </p>
                    </div>
                )}


                {/* ================= PRODUCTS ================= */}
                {!loading && filteredProducts.length > 0 && (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {filteredProducts.map((product) => (

                            <div
                                key={product._id}
                                className="
                                    group
                                    bg-white
                                    rounded-3xl
                                    overflow-hidden
                                    shadow-md
                                    hover:shadow-2xl
                                    transition-all
                                    duration-500
                                    hover:-translate-y-2
                                "
                            >

                                {/* IMAGE */}
                                <div className="relative overflow-hidden">

                                    <img
                                        src={`http://localhost:5000/uploads/${product.images?.[0]}`}
                                        alt={product.name}
                                        className="
                                            h-72
                                            w-full
                                            object-cover
                                            transition-transform
                                            duration-700
                                            group-hover:scale-110
                                        "
                                    />


                                    {/* Discount */}
                                    {product.discount && (
                                        <span className="
                                            absolute
                                            top-4
                                            left-4
                                            bg-red-500
                                            text-white
                                            text-xs
                                            px-3
                                            py-1
                                            rounded-full
                                            font-semibold
                                        ">
                                            {product.discount}
                                        </span>
                                    )}


                                    {/* Hover Icons */}
                                    <div className="
                                        absolute
                                        right-4
                                        top-4
                                        flex
                                        flex-col
                                        gap-3
                                        opacity-0
                                        translate-x-5
                                        group-hover:opacity-100
                                        group-hover:translate-x-0
                                        transition-all
                                        duration-500
                                    ">

                                        <button className="
                                            bg-white
                                            p-2
                                            rounded-full
                                            shadow-lg
                                            hover:scale-110
                                            transition
                                        ">
                                            <Heart size={18} />
                                        </button>

                                        <Link
                                            to={`/product/${product._id}`}
                                            className="
                                                bg-white
                                                p-2
                                                rounded-full
                                                shadow-lg
                                                hover:scale-110
                                                transition
                                            "
                                        >
                                            <Eye size={18} />
                                        </Link>

                                    </div>


                                    {/* Quick Add */}
                                    <div className="
                                        absolute
                                        bottom-0
                                        left-0
                                        right-0
                                        translate-y-full
                                        group-hover:translate-y-0
                                        transition-transform
                                        duration-500
                                    ">

                                        <button
                                            onClick={() =>
                                                addToCart(product._id)
                                            }
                                            className="
                                                w-full
                                                bg-black/90
                                                text-white
                                                py-3
                                                flex
                                                items-center
                                                justify-center
                                                gap-2
                                                hover:bg-black
                                            "
                                        >
                                            <ShoppingCart size={18} />
                                            Quick Add
                                        </button>

                                    </div>

                                </div>


                                {/* CONTENT */}
                                <div className="p-5">

                                    <Link
                                        to={`/product/${product._id}`}
                                    >
                                        <h3 className="
                                            font-semibold
                                            text-lg
                                            hover:text-indigo-600
                                            transition
                                        ">
                                            {product.name}
                                        </h3>
                                    </Link>


                                    {/* Price */}
                                    <div className="flex items-center gap-2 mt-2">

                                        <span className="
                                            text-indigo-600
                                            font-bold
                                            text-xl
                                        ">
                                            ₹{product.price}
                                        </span>

                                        {product.oldPrice && (
                                            <span className="
                                                text-gray-400
                                                line-through
                                            ">
                                                ₹{product.oldPrice}
                                            </span>
                                        )}

                                    </div>


                                    {/* Rating */}
                                    <div className="flex mt-3 text-yellow-400">
                                        ⭐⭐⭐⭐⭐
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>
                )}


                {/* ================= NO PRODUCT ================= */}
                {!loading && filteredProducts.length === 0 && (

                    <div className="text-center py-20">

                        <h2 className="text-2xl font-bold">
                            No Products Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Try searching with a different name.
                        </p>

                    </div>

                )}

            </div>

        </section>
    );
}