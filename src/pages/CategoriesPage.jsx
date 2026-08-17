import { Link } from "react-router-dom";
import { categories } from "../data/categories";

export default function CategoriesPage() {
    return (
        <section className="bg-slate-50 min-h-screen py-20">

            <div className="max-w-7xl mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-12">
                    <p className="text-indigo-600 font-semibold uppercase tracking-wider">
                        Explore
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold mt-2">
                        Shop By Category
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Explore our top categories
                    </p>
                </div>


                {/* Categories */}
                <div className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    xl:grid-cols-5
                    gap-6
                ">

                    {categories.map((category) => (

                        <Link
                            key={category.id}
                            to={`/category/${category.slug}`}
                            className="
                                group
                                relative
                                overflow-hidden
                                rounded-3xl
                                shadow-lg
                                hover:shadow-2xl
                                transition-all
                                duration-500
                                hover:-translate-y-2
                            "
                        >

                            {/* Image */}
                            <img
                                src={category.image}
                                alt={category.name}
                                className="
                                    h-64
                                    w-full
                                    object-cover
                                    transition-transform
                                    duration-700
                                    group-hover:scale-110
                                "
                            />


                            {/* Overlay */}
                            <div
                                className="
                                    absolute
                                    inset-0
                                    bg-black/30
                                    group-hover:bg-black/50
                                    transition-all
                                    duration-500
                                "
                            />


                            {/* Content */}
                            <div
                                className="
                                    absolute
                                    inset-0
                                    flex
                                    items-end
                                    justify-center
                                    pb-7
                                "
                            >
                                <div className="text-center">

                                    <h2
                                        className="
                                            text-white
                                            text-xl
                                            font-bold
                                            tracking-wide
                                        "
                                    >
                                        {category.name}
                                    </h2>

                                    <p className="
                                        text-white/80
                                        text-sm
                                        mt-1
                                        opacity-0
                                        translate-y-3
                                        group-hover:opacity-100
                                        group-hover:translate-y-0
                                        transition-all
                                        duration-500
                                    ">
                                        Explore Products →
                                    </p>

                                </div>
                            </div>

                        </Link>

                    ))}

                </div>

            </div>

        </section>
    );
}