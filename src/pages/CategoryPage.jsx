import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Filter,
  Heart,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import Layout from "../layout/Layout";
import axios from "axios";

export default function CategoryPage() {
  const { slug } = useParams();
  console.log(slug)

  const [products, setproducts] = useState([])
  console.log(products)


  const sendSlugData = async () => {
    const res = await axios.post(`http://localhost:5000/api/products/getslugdata/${slug}`)
    setproducts(res.data.data)
  }

  useEffect(() => {
    sendSlugData()
  }, [slug])


  return (
    <Layout>


      <div className="bg-slate-50 min-h-screen">

        <section className="bg-gradient-to-r from-indigo-600 to-purple-700 py-20">
          <div className="max-w-7xl mx-auto px-4">

            <h1 className="text-white text-4xl md:text-6xl font-bold capitalize">
              {slug}
            </h1>

            <p className="text-gray-200 mt-4">
              Discover the best {slug} collection
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-gray-500">
            Home / Category /{" "}
            <span className="capitalize text-black">
              {slug}
            </span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-12">

          <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

            <button
              // onClick={() => setShowFilter(true)}
              className="md:hidden flex items-center justify-center gap-2 border rounded-xl py-3"
            >
              <Filter size={18} />
              Filters
            </button>

            <select className="border rounded-xl px-4 py-3 bg-white">
              <option>Newest</option>
              <option>Price Low To High</option>
              <option>Price High To Low</option>
              <option>Top Rated</option>
            </select>
          </div>

          <div className="flex gap-8">



            <div className="flex-1">

              <div
                className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-6
              "
              >
                {products.map((product) => (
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
                    <div className="relative overflow-hidden">

                      <img
                        src={`http://localhost:5000/uploads/${product?.images}`}
                        alt={product?.name}
                        className="
                        h-72
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                      />

                      <button
                        className="
                        absolute
                        top-4
                        right-4
                        bg-white
                        p-2
                        rounded-full
                        shadow
                      "
                      >
                        <Heart size={18} />
                      </button>
                    </div>

                    <div className="p-5">

                      <h3 className="font-semibold text-lg">
                        {product.name}
                      </h3>

                      <div className="flex items-center gap-2 mt-2">
                        <Star
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                        {product.rating}
                      </div>

                      <div className="mt-3 flex items-center gap-3">
                        <span className="text-indigo-600 font-bold text-xl">
                          ${product.price}
                        </span>

                        <span className="line-through text-gray-400">
                          ${product.oldPrice}
                        </span>
                      </div>



                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}