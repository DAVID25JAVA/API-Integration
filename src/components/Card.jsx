import Image from "next/image";
import Link from "next/link";
import React from "react";

function Card({ productdetails }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md  hover:shadow-lg transition-all duration-300">
      <div className="flex justify-center">
        <Link href={`/products/${productdetails?.id}`}>
        <Image
          alt={productdetails?.title}
          src={productdetails?.image}
          width={100}
          height={100}
          className="object-contain rounded-lg w-36 h-32 cursor-pointer"
        />
        </Link>
      </div>

      <h2 className="text-lg font-semibold text-gray-800 mt-4 line-clamp-2">
        {productdetails?.title}
      </h2>

      <div className="flex justify-between items-center mt-2">
        <p className="text-sm text-gray-500">{productdetails?.category}</p>
        <p className="text-xl font-semibold text-green-600">
          ₹{productdetails?.price}
        </p>
      </div>

      <p className="text-sm text-gray-600 mt-2 line-clamp-3">
        {productdetails?.description}
      </p>
    </div>
  );
}

export default Card;
