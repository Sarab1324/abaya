import React, { useState, useRef } from "react";
import { toast } from "react-hot-toast";

export default function AdminCreateProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
    subCategoryId: "",
    size: [],
  });

  const [sizeInput, setSizeInput] = useState("");
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAddSize = () => {
    if (sizeInput.trim()) {
      setForm({ ...form, size: [...form.size, sizeInput] });
      setSizeInput("");
    }
  };

  const handleRemoveSize = (index) => {
    setForm({ ...form, size: form.size.filter((_, i) => i !== index) });
  };

  const handleFileSelect = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();

    // ✅ VALIDATION - Check all required fields
    if (!form.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    if (!form.price || isNaN(form.price) || form.price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    if (!form.categoryId || isNaN(form.categoryId)) {
      toast.error("Please enter a valid category ID");
      return;
    }

    if (!form.subCategoryId || isNaN(form.subCategoryId)) {
      toast.error("Please enter a valid subcategory ID");
      return;
    }

    if (!selectedFile) {
      toast.error("Please select an image");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      
      // ✅ Make sure all values are strings or proper types
      formData.append("name", form.name.trim());
      formData.append("price", String(form.price));
      formData.append("description", form.description.trim() || ""); // Default to empty string
      formData.append("categoryId", String(form.categoryId));
      formData.append("subCategoryId", String(form.subCategoryId));
      formData.append("size", JSON.stringify(form.size.length > 0 ? form.size : []));
      formData.append("images", selectedFile);

      console.log("📤 Sending product data:");
      for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }

      const response = await fetch("http://localhost:8080/api/mysql/products", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create product");
      }

      toast.success("✅ Product created successfully!");
      console.log("✅ Product created:", data);
      
      // Reset form
      setForm({
        name: "",
        price: "",
        description: "",
        categoryId: "",
        subCategoryId: "",
        size: [],
      });
      setSelectedFile(null);
      fileInputRef.current.value = "";
    } catch (err) {
      console.error("❌ Error:", err);
      toast.error(err.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-3xl font-bold mb-8">Create New Product</h1>

        <form onSubmit={handleCreateProduct} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Enter price"
              step="0.01"
              min="0"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="4"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Category ID *
            </label>
            <input
              type="number"
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              placeholder="e.g., 1"
              min="1"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Find category ID from categories table
            </p>
          </div>

          {/* Subcategory */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Subcategory ID *
            </label>
            <input
              type="number"
              name="subCategoryId"
              value={form.subCategoryId}
              onChange={handleChange}
              placeholder="e.g., 1"
              min="1"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Find subcategory ID from subcategories table
            </p>
          </div>

          {/* Sizes */}
          <div>
            <label className="block text-sm font-medium mb-2">Sizes</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={sizeInput}
                onChange={(e) => setSizeInput(e.target.value)}
                placeholder="Enter size (e.g., 52, 54)"
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={handleAddSize}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Add Size
              </button>
            </div>
            {form.size.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {form.size.map((size, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {size}
                    <button
                      type="button"
                      onClick={() => handleRemoveSize(index)}
                      className="hover:text-red-600 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Image *
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="w-full border rounded-lg px-4 py-2"
              required
            />
            {selectedFile && (
              <p className="text-sm text-green-600 mt-2">
                ✅ Selected: {selectedFile.name}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Creating Product..." : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
}