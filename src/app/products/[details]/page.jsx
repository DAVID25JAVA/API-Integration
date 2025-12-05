"use client";
import { apiRequest } from "@/components/API/API";
import { MoveLeftIcon } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { HashLoader } from "react-spinners";

function page({ params }) {
  const id = use(params);
  const [loading, setLoading] = useState(false);
  const [productdetails, setProductsDetails] = useState();

  useEffect(() => {
    if (id?.details) {
      fetchById(id?.details);
    }
  }, [id?.details]);

  const fetchById = async (id) => {
    setLoading(true);
    try {
      const data = await apiRequest({
        method: "get",
        route: `/products/${id}`,
      });
      setProductsDetails(data?.data);
      setLoading(false);
      console.log(data);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto my-20 px-4">
      <Link href={"/products"} className="text-gray-700  cursor-pointer ">
        <p className="py-10 flex items-center gap-2"> <MoveLeftIcon/> Back to Product</p>
      </Link>
      {loading ? (
        <p className="text-center text-xl font-semibold flex items-center justify-center h-screen"><HashLoader /></p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-2xl shadow-lg">
          {/* LEFT IMAGE SECTION */}
          <div className="flex justify-center items-center">
            <img
              src={productdetails?.image}
              alt={productdetails?.title}
              className="w-full h-[350px] object-contain rounded-xl transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* RIGHT DETAILS SECTION */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-700">
              {productdetails?.title}
            </h1>

            <p className="text-gray-500 mb-4 leading-relaxed">
              {productdetails?.description}
            </p>

            <p className="text-3xl font-bold text-green-600 mb-4">
              ₹{productdetails?.price}
            </p>

            {/* Rating */}
            {productdetails?.rating && (
              <p className="text-yellow-500 font-semibold mb-4">
                ⭐ {productdetails?.rating?.rate} / 5
                <span className="text-gray-600 ml-2">
                  ({productdetails?.rating?.count} reviews)
                </span>
              </p>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
              <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition">
                Add to Cart
              </button>

              <button className="border border-black px-6 py-3 text-gray-700 rounded-xl hover:bg-black hover:text-white transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default page;
