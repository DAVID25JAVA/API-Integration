"use client";
import React, { useEffect, useState } from "react";
import { apiRequest } from "@/components/API/API";
import Card from "@/components/Card";
import { HashLoader } from "react-spinners";

function Page() {
  const CACHE_KEY = "products_cache";
  const CACHE_TIME = 1000 * 60 * 30;  

  // Initialize state with cache data if available
  const getInitialData = () => {
    if (typeof window === 'undefined') return [];
    
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        // Check if cache is still valid
        if (Date.now() - parsed.timestamp < CACHE_TIME) {
          console.log("Loaded from CACHE (initial)");
          return parsed.data;
        }
      }
    } catch (err) {
      console.log("Cache init error:", err);
    }
    return [];
  };

  const [products, setProducts] = useState(getInitialData);
  const [masterProducts, setMasterProducts] = useState(getInitialData);
  const [loading, setLoading] = useState(getInitialData().length === 0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    // Only fetch if we don't have cached data
    if (masterProducts.length === 0) {
      fetchFromAPI();
    }
  }, []);

  // Fetch from API
  const fetchFromAPI = async () => {
    setLoading(true);
    try {
      const result = await apiRequest({ method: "get", route: "/products" });

      if (!result?.success || !result?.data) {
        throw new Error("Invalid API Response");
      }

      setMasterProducts(result.data);
      setProducts(result.data);

      // Save to cache
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          data: result.data,
          timestamp: Date.now(),
        })
      );

      console.log("Fetched API & Cached");

    } catch (err) {
      console.log("API Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Filter Logic
  useEffect(() => {
    filterProducts();
  }, [search, category, masterProducts]);

  const filterProducts = () => {
    let updated = [...masterProducts];

    if (search.trim() !== "") {
      updated = updated.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.trim() !== "") {
      updated = updated.filter((p) => p.category === category);
    }

    setProducts(updated);
  };

  // Category list
  const uniqueCategories = [...new Set(masterProducts.map((item) => item.category))];

  if (loading)
    return (
      <h2 className="text-center text-lg flex items-center justify-center h-screen font-semibold">
        <HashLoader />
      </h2>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-28">
      {/* Search + Category Filter */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Search Box */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="py-2 px-3 w-full sm:w-60 border border-gray-400 rounded-lg shadow-sm text-gray-700"
          />
        </div>

        {/* Category Filter */}
        <div className="w-full sm:w-48">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2 border border-gray-400 rounded-lg shadow-sm text-gray-700"
          >
            <option value="">All Categories</option>
            {uniqueCategories.map((item, idx) => (
              <option key={idx} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((data) => (
          <Card productdetails={data} key={data.id} />
        ))}
      </div>

      {products.length === 0 && (
        <p className="text-center text-gray-600 mt-10">No products found.</p>
      )}
    </div>
  );
}

export default Page;