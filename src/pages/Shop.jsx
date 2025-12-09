// src/pages/Shop.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

import { fetchCategories } from "../redux/slices/categoriesSlice";
import { fetchSubcategories } from "../redux/slices/subcategoriesSlice";
import { fetchProducts } from "../redux/slices/productsSlice";

const ITEMS_PER_PAGE = 8;

export default function Shop() {
  const navigate = useNavigate(); // ✅ ADD THIS
  const dispatch = useDispatch();

  const categories = useSelector((s) => s.categories.list);
  const subcategories = useSelector((s) => s.subcategories.list);
  const products = useSelector((s) => s.products.list);

  // Filters
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState(null);
  const [openCategory, setOpenCategory] = useState(null);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const cartIconRef = useRef(null);

  // ================================
  // FETCH DATA FROM MYSQL USING REDUX
  // ================================
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSubcategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  // CATEGORY TREE
  const categoryTree = useMemo(() => {
    return [
      { id: null, name: "All", subcategories: [] },
      ...categories.map((cat) => ({
        ...cat,
        subcategories: subcategories.filter(
          (sub) => sub.category_id === cat.id
        ),
      })),
    ];
  }, [categories, subcategories]);

  useEffect(() => {
    setSelectedSubcategoryId(null);
    setPage(1);
  }, [selectedCategoryId]);

  // ================================
  // FILTERING & SORTING
  // ================================
  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategoryId) {
      list = list.filter((p) => p.category_id === selectedCategoryId);
    }

    if (selectedSubcategoryId) {
      list = list.filter((p) => p.subcategory_id === selectedSubcategoryId);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      );
    }

    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "newest")
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [products, selectedCategoryId, selectedSubcategoryId, search, sort]);

  // PAGINATION
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // ADD TO CART
  const handleAddToCart = (p) => {
    dispatch(addToCart(p));

    if (cartIconRef.current) {
      cartIconRef.current.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.3)" },
          { transform: "scale(1)" },
        ],
        { duration: 300 }
      );
    }
  };

  // ================================
  // UI
  // ================================
  return (
    <div className="min-h-screen bg-gray-50 py-6 md:py-12 px-4">
      <div className="max-w-7xl mx-auto flex gap-6">
        {/* SIDEBAR */}
        <aside className="hidden md:block w-64 bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-3">Categories</h3>

          {categoryTree.map((cat) => (
            <div key={cat.id ?? "all"} className="mt-2">
              <div
                onClick={() => {
                  setSelectedCategoryId(cat.id);
                  setOpenCategory(cat.id);
                }}
                className={`cursor-pointer py-2 px-3 rounded-lg ${
                  selectedCategoryId === cat.id
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </div>

              {cat.id &&
                openCategory === cat.id &&
                cat.subcategories.length > 0 && (
                  <div className="ml-4 mt-2 space-y-1">
                    {cat.subcategories.map((sub) => (
                      <div
                        key={sub.id}
                        onClick={() => setSelectedSubcategoryId(sub.id)}
                        className={`cursor-pointer px-3 py-1 rounded text-sm ${
                          selectedSubcategoryId === sub.id
                            ? "bg-gray-300"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        {sub.name}
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </aside>

        {/* PRODUCT GRID */}
        <div className="flex-1">
          {/* SEARCH + SORT */}
          <div className="flex justify-between mb-6 gap-4">
            <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow flex-1">
              <FiSearch className="text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full outline-none"
              />
            </div>

            <select
              className="px-3 py-2 rounded-lg border bg-white shadow-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Low to High</option>
              <option value="price_desc">High to Low</option>
            </select>
          </div>

          {/* PRODUCT CARDS - SINGLE RENDER */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginated.map((product) => {
              // ✅ Use 'image' field which is the full URL
              const imageUrl = product.image || "https://via.placeholder.com/300x300?text=No+Image";

              return (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {/* Image */}
                  <div className="h-44 w-full bg-gray-200 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.error("Image failed to load:", imageUrl);
                        e.target.src = "https://via.placeholder.com/300x300?text=No+Image";
                      }}
                      onLoad={() => {
                        console.log("Image loaded successfully:", imageUrl);
                      }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-sm line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {product.category_name || "N/A"}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <span className="font-bold text-green-700">
                        ₹{product.price}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        className="bg-black text-white px-3 py-2 rounded-lg text-xs hover:bg-gray-800"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* PAGINATION */}
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-2 bg-white rounded shadow hover:bg-gray-100"
            >
              Prev
            </button>

            <div className="px-3 py-2 bg-white rounded shadow">
              Page {page} / {totalPages}
            </div>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-2 bg-white rounded shadow hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}