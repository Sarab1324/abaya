import React, { useState, useRef, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { fetchProducts } from "../redux/slices/productsSlice";
import { toast } from "react-hot-toast";

const ProductDetails = () => {
  const { productId } = useParams(); // Get product ID from URL
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Get products from Redux
  const products = useSelector((state) => state.products?.list || []);
  
  // ✅ Memoize the product lookup to avoid selector warning
  const product = useMemo(() => {
    const id = parseInt(productId);
    const found = products.find((p) => p.id === id);
    console.log("🔍 ProductDetails - Looking for ID:", id);
    console.log("📦 Available products:", products.map(p => p.id));
    console.log("✅ Found product:", found);
    return found;
  }, [products, productId]);
  const productSizes = product?.sizes || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImg, setSelectedImg] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [zoomVisible, setZoomVisible] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });

  const imgRef = useRef(null);

  // ✅ Fetch products if not already loaded
  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // ✅ Set selected image when product changes
  useEffect(() => {
    if (product?.images && product.images.length > 0) {
      // ✅ Convert image path to full URL
      const imagePath = product.images[0];
      const fullUrl = imagePath.startsWith('http') 
        ? imagePath 
        : `http://localhost:8080${imagePath}`;
      setSelectedImg(fullUrl);
    } else {
      setSelectedImg("https://via.placeholder.com/500?text=No+Image");
    }
  }, [product]);

  // If product not found, show error
  if (!product) {
    return (
      <div className="w-full px-4 md:px-12 py-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Product not found</h2>
            <button
              onClick={() => navigate("/shop")}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
            >
              Back to Shop
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Handle size selection
  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  // Handle add to cart
  // In ProductDetails.jsx, update the handleAddToCart function:

const handleAddToCart = () => {
  // Only check size if product has sizes
  if (productSizes.length > 0 && !selectedSize) {
    toast.error("Please select a size");
    return;
  }

  dispatch(addToCart({
    ...product,
    selectedSize: selectedSize || "One Size", // Default if no size selected
    quantity
  }));
  toast.success(`Added ${quantity} item(s) to cart`);
};

// Also update the size selection section to be more flexible:

{/* ✅ Size Selection */}
{productSizes && productSizes.length > 0 && (
  <div>
    <h3 className="text-sm font-semibold mb-2">Select Size</h3>
    <div className="flex flex-wrap gap-3">
      {productSizes.map((s) => (
        <button
          key={s}
          onClick={() => handleSizeSelect(s)}
          className={`px-4 py-2 rounded-lg border transition ${
            selectedSize === s 
              ? "bg-black text-white border-black" 
              : "bg-white border-gray-200 hover:border-gray-400"
          }`}
          aria-pressed={selectedSize === s}
        >
          {s}
        </button>
      ))}
    </div>
  </div>
)}
  // Navigation
  const prevSlide = () => {
    if (product.images.length > 1) {
      const newIndex = currentIndex === 0 ? product.images.length - 1 : currentIndex - 1;
      setCurrentIndex(newIndex);
      const imagePath = product.images[newIndex];
      const fullUrl = imagePath.startsWith('http') 
        ? imagePath 
        : `http://localhost:8080${imagePath}`;
      setSelectedImg(fullUrl);
    }
  };

  const nextSlide = () => {
    if (product.images.length > 1) {
      const newIndex = currentIndex === product.images.length - 1 ? 0 : currentIndex + 1;
      setCurrentIndex(newIndex);
      const imagePath = product.images[newIndex];
      const fullUrl = imagePath.startsWith('http') 
        ? imagePath 
        : `http://localhost:8080${imagePath}`;
      setSelectedImg(fullUrl);
    }
  };

  const handleThumbClick = (i) => {
    setCurrentIndex(i);
    const imagePath = product.images[i];
    const fullUrl = imagePath.startsWith('http') 
      ? imagePath 
      : `http://localhost:8080${imagePath}`;
    setSelectedImg(fullUrl);
  };

  // Zoom functionality
  const handleMouseMove = (e) => {
    if (!imgRef.current) return;

    const rect = imgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setZoomPos({ x, y });

    const lensSize = 150;
    let lensX = x - lensSize / 2;
    let lensY = y - lensSize / 2;

    lensX = Math.max(0, Math.min(lensX, rect.width - lensSize));
    lensY = Math.max(0, Math.min(lensY, rect.height - lensSize));

    setLensPos({ x: lensX, y: lensY });
  };

  const isDesktop = () => window.innerWidth >= 768;

  // Get product sizes
 

  return (
    <div className="w-full px-4 md:px-12 py-8 relative">
      <div className="max-w-[1200px] mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* LEFT SIDE IMAGE AREA */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative"
          >
            {/* ARROWS */}
            {product.images && product.images.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="hidden md:flex z-30 absolute left-2 top-1/2 -translate-y-1/2 
                  items-center justify-center bg-white rounded-full w-10 h-10 shadow"
                >
                  <FaChevronLeft />
                </button>

                <button
                  onClick={nextSlide}
                  className="hidden md:flex z-30 absolute right-2 top-1/2 -translate-y-1/2 
                  items-center justify-center bg-white rounded-full w-10 h-10 shadow"
                >
                  <FaChevronRight />
                </button>
              </>
            )}

            {/* MAIN IMAGE */}
            <div
              className="relative border rounded-xl overflow-hidden bg-white"
              onMouseEnter={() => isDesktop() && setZoomVisible(true)}
              onMouseLeave={() => isDesktop() && setZoomVisible(false)}
              onMouseMove={(e) => isDesktop() && handleMouseMove(e)}
            >
              {zoomVisible && (
                <div
                  className="absolute bg-white/20 border border-gray-300 backdrop-blur-sm pointer-events-none"
                  style={{
                    width: 250,
                    height: 150,
                    left: lensPos.x,
                    top: lensPos.y,
                  }}
                ></div>
              )}

              <img
                ref={imgRef}
                src={selectedImg}
                className="w-full h-[460px] md:h-[520px] object-cover"
                draggable={false}
                alt={product.name}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/500?text=No+Image";
                }}
              />
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto">
                {product.images.map((img, i) => {
                  const fullUrl = img.startsWith('http') 
                    ? img 
                    : `http://localhost:8080${img}`;
                  return (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      key={i}
                      onClick={() => handleThumbClick(i)}
                      className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border ${
                        currentIndex === i ? "border-black" : "border-gray-200"
                      }`}
                      aria-label={`Show image ${i + 1}`}
                    >
                      <img src={fullUrl} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                    </motion.button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* RIGHT SIDE: PRODUCT INFO */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="space-y-4"
          >
            {/* ✅ Product Name */}
            <h1 className="text-2xl md:text-3xl font-extrabold">
              {product.name}
            </h1>

            {/* ✅ Price */}
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold">₹{product.price}</div>
            </div>

            {/* ✅ Category & Subcategory */}
            <div className="text-sm text-gray-600">
              <p>{product.category_name} • {product.subcategory_name}</p>
            </div>

            {/* ✅ Size Selection */}
            {productSizes.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Select Size</h3>
                <div className="flex flex-wrap gap-3">
                  {productSizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSizeSelect(s)}
                      className={`px-4 py-2 rounded-lg border ${
                        selectedSize === s ? "bg-black text-white border-black" : "bg-white border-gray-200"
                      }`}
                      aria-pressed={selectedSize === s}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ✅ Quantity + Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-17 p-2 border rounded-lg"
                  aria-label="Quantity"
                />
              </div>

              <button
                onClick={handleAddToCart}
                className="flex items-center md:mt-6 gap-3 bg-black text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition"
                aria-label="Add to cart"
              >
                <FiShoppingCart />
                Add to Cart
              </button>
            </div>

            {/* ✅ Product Description */}
            <div className="mt-2 text-gray-700">
              <h4 className="font-semibold mb-2">Product Description</h4>
              <p className="text-sm leading-relaxed">
                {product.desc || "No description available"}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Zoom Panel */}
        <AnimatePresence>
          {zoomVisible && isDesktop() && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="hidden md:block fixed! right-4 top-50 w-[610px] h-[350px] rounded-xl overflow-hidden shadow-2xl bg-white z-50"
              role="img"
              aria-label="Zoomed product preview"
            >
              <div
                className="w-full h-full bg-no-repeat"
                style={{
                  backgroundImage: `url(${selectedImg})`,
                  backgroundSize: "140%",
                  backgroundPosition: imgRef.current
                    ? `${(zoomPos.x / imgRef.current.clientWidth) * 100}% ${(zoomPos.y / imgRef.current.clientHeight) * 100}%`
                    : "50% 50%",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductDetails;