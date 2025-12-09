import React from "react";

const NewArrivals = ({ products = [
  {
    id: 1,
    name: "Elegant Floral Print Abaya",
    image: "https://via.placeholder.com/300x350/4A90E2/FFFFFF?text=New+Arrival",
    brand: "Luxury Fabrics",
    sizes: ["S", "M", "L", "XL"],
    color: "Navy gray",
    price: 3200,
    stock: 8,
    isNew: true,
    discount: 15,
  },
  {
    id: 2,
    name: "Embroidepurple Silk Kaftan",
    image: "https://via.placeholder.com/300x350/FF6B6B/FFFFFF?text=New+Arrival",
    brand: "Silk House",
    sizes: ["M", "L", "XL"],
    color: "Burgundy",
    price: 4500,
    stock: 5,
    isNew: true,
    discount: 10,
  },
  {
    id: 3,
    name: "Modern Open Front Abaya",
    image: "https://via.placeholder.com/300x350/51CF66/FFFFFF?text=New+Arrival",
    brand: "Modest Wear",
    sizes: ["S", "M", "L"],
    color: "Forest Green",
    price: 2800,
    stock: 12,
    isNew: true,
    discount: 0,
  },
  {
    id: 4,
    name: "Premium Nida Abaya Set",
    image: "https://via.placeholder.com/300x350/FFD93D/000000?text=New+Arrival",
    brand: "Nida Collection",
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Charcoal Gray",
    price: 3800,
    stock: 6,
    isNew: true,
    discount: 20,
  },
  {
    id: 5,
    name: "Designer Crystal Abaya",
    image: "https://via.placeholder.com/300x350/9B59B6/FFFFFF?text=New+Arrival",
    brand: "Crystal Designs",
    sizes: ["M", "L"],
    color: "Royal Purple",
    price: 5200,
    stock: 3,
    isNew: true,
    discount: 5,
  },
  {
    id: 6,
    name: "Lightweight Chiffon Abaya",
    image: "https://via.placeholder.com/300x350/34495E/FFFFFF?text=New+Arrival",
    brand: "Airy Fabrics",
    sizes: ["S", "M", "L", "XL"],
    color: "Slate Gray",
    price: 2600,
    stock: 15,
    isNew: true,
    discount: 0,
  },
  {
    id: 7,
    name: "Traditional Black Abaya",
    image: "https://via.placeholder.com/300x350/2C3E50/FFFFFF?text=New+Arrival",
    brand: "Classic Collection",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    color: "Black",
    price: 2200,
    stock: 20,
    isNew: true,
    discount: 8,
  },
  {
    id: 8,
    name: "Embellished Evening Abaya",
    image: "https://via.placeholder.com/300x350/E74C3C/FFFFFF?text=New+Arrival",
    brand: "Evening Elegance",
    sizes: ["S", "M", "L"],
    color: "Ruby purple",
    price: 4800,
    stock: 4,
    isNew: true,
    discount: 12,
  }
] }) => {
  return (
    <div className="w-full py-8 overflow-hidden px-4 sm:px-10 bg-white">
      <div className="flex justify-between items-center mb-6 px-2 md:px-0">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0b1b3f]">
          New Arrivals
        </h2>
        <span className="text-xs sm:text-sm bg-purple-500 text-white px-2 sm:px-3 py-1 rounded-full animate-pulse">
          Fresh Collection
        </span>
      </div>

      <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-7 px-2 md:px-2">
        {products.slice(0, 8).map((item) => (
          <div
            key={item.id}
            className="border rounded-2xl p-3 sm:p-3 shadow-sm hover:shadow-lg transition-all duration-300 bg-white relative group"
          >
            {/* New Badge */}
            {item.isNew && (
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                NEW
              </div>
            )}

            {/* Discount Badge */}
            {item.discount > 0 && (
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                {item.discount}% OFF
              </div>
            )}

            {/* Product Image */}
            <div className="w-full h-32 sm:h-36 md:h-40 overflow-hidden rounded-xl relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Product Name */}
            <h3 className="mt-2 sm:mt-3 font-semibold text-gray-800 text-base sm:text-lg leading-tight line-clamp-2">
              {item.name}
            </h3>

            {/* Brand + Size */}
            <div className="flex justify-between items-center mt-2 text-xs sm:text-sm font-medium text-gray-700">
              <span className="text-blue-600 truncate">{item.brand}</span>
              <div className="flex items-center gap-1">
                <span className="hidden xs:inline">Size:</span>
                <select className="border rounded px-1 py-0.5 text-xs sm:text-sm bg-white">
                  {item.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Color */}
            <p className="text-xs sm:text-sm text-gray-700 mt-1">
              Color: <span className="font-medium">{item.color}</span>
            </p>

            {/* Price */}
            <div className="flex items-center gap-2 mt-2">
              <p className="text-lg sm:text-xl font-bold text-gray-800">
                ₹{item.discount > 0 ? (item.price * (1 - item.discount / 100)).toFixed(0) : item.price}
              </p>
              {item.discount > 0 && (
                <p className="text-xs sm:text-sm text-gray-500 line-through">
                  ₹{item.price}
                </p>
              )}
            </div>

            {/* Stock */}
            <p className={`text-xs sm:text-sm mt-1 ${item.stock < 5 ? 'text-purple-600' : 'text-gray-600'}`}>
              {item.stock < 5 ? `Only ${item.stock} left!` : `${item.stock} in Stock`}
            </p>

            {/* Add to Cart Button */}
            <button className="w-full bg-gray-600 text-white py-2 rounded-xl mt-2 sm:mt-3 text-xs sm:text-sm font-semibold hover:bg-gray-700 transition-colors duration-200">
              Add To Cart 🛒
            </button>
          </div>
        ))}
      </div>

      {/* View More Button */}
      <div className="w-full flex justify-end mt-6 px-2 md:px-0">
        <button className="text-gray-700 font-semibold hover:underline text-base sm:text-lg">
          View More →
        </button>
      </div>
    </div>
  );
};

export default NewArrivals;