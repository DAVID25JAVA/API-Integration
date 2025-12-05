import Link from "next/link";
import React from "react";

export default function HeroSection() {
  return (
    <section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full bg-no-repeat bg-cover bg-center text-sm py-32 p-5">
      {/* Announcement Box */}
      <div
        className="flex items-center gap-2  border border-slate-500 hover:border-slate-400/70 
      rounded-full md:w-max md:mx-auto px-4 py-2  mt-10 "
      >
        <span className="text-gray-700 text-[10px] md:text-base">New announcement on your inbox</span>
        <button className="flex items-center gap-1 font-medium text-gray-700">
          <span className="text-gray-700">Read more</span>→
        </button>
      </div>

      {/* Main Heading */}
      <h5 className="text-4xl text-gray-700 md:text-7xl font-medium max-w-[900px] text-center mx-auto mt-8">
       Discover products you’ll love, delivered fast.
      </h5>

      {/* Description */}
      <p className="text-sm text-gray-700 md:text-base mx-auto max-w-2xl text-center mt-6 max-md:px-2">
        Build sleek, consistent UIs without wrestling with design systems, our
        components handle the heavy lifting so you can ship faster.
      </p>

      {/* Buttons */}
      <div className="mx-auto w-full flex items-center justify-center gap-3 mt-4">
        <Link href={"/products"} className="">
          <button className="bg-slate-800 cursor-pointer hover:bg-black text-white px-6 py-3 rounded-full font-medium transition">
             Products
          </button>
        </Link>
      </div>
    </section>
  );
}
