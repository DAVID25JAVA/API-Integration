import { ChartNoAxesColumn } from "lucide-react";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export default function Footer() {
  return (
    <footer
      className={`${poppins.className} flex flex-col  items-center justify-around w-full py-16 text-sm bg-slate-50 text-gray-800/70`}
    >
      {/* Logo */}
      <ChartNoAxesColumn className="text-gray-800 font-extrabold" size={80} />

      {/* Copyright */}
      <p className="mt-4 text-center">
        Copyright © 2025{" "}
        <Link
          href="https://david-portfolio-o7yw.vercel.app/"
          target="blank"
          className="font-medium hover:text-black transition"
        >
          David.dev
        </Link>
        . All rights reserved.
      </p>

      {/* Links */}
      <div className="flex items-center gap-4 mt-6">
        <a
          href="#"
          className="font-medium text-gray-800 hover:text-black transition"
        >
          Brand Guidelines
        </a>

        <div className="h-4 w-px bg-black/20"></div>

        <a
          href="#"
          className="font-medium text-gray-800 hover:text-black transition"
        >
          Trademark Policy
        </a>
      </div>
    </footer>
  );
}
