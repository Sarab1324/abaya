import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../redux/slices/categoriesSlice";
import {
  fetchSubcategories,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory,
} from "../redux/slices/subcategoriesSlice";

export default function AdminCategoryPage() {
  const dispatch = useDispatch();
  const { list: categories } = useSelector((state) => state.categories);
  const { list: subcategories } = useSelector((state) => state.subcategories);

  const [catName, setCatName] = useState("");
  const [subName, setSubName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSubcategories());
  }, [dispatch]);

  const handleCreateCategory = () => {
    if (!catName.trim()) return alert("Name required");
    dispatch(createCategory({ name: catName.trim() }));
    setCatName("");
  };

  const handleCreateSub = () => {
    if (!subName.trim() || !selectedCategory) return alert("Select category & sub name");
    dispatch(createSubcategory({ name: subName.trim(), category_id: selectedCategory }));
    setSubName("");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Manage Categories</h2>

      <div className="mb-6">
        <input className="border px-3 py-2 mr-2" value={catName} onChange={(e) => setCatName(e.target.value)} placeholder="Category name" />
        <button className="bg-green-600 text-white px-4 py-2" onClick={handleCreateCategory}>Create Category</button>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold">Categories</h3>
        <ul>
          {categories.map((c) => (
            <li key={c.id} className="flex items-center gap-3">
              <span>{c.name}</span>
              <button className="text-red-600" onClick={() => dispatch(deleteCategory(c.id))}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <hr />

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Manage Subcategories</h2>
        <select value={selectedCategory || ""} onChange={(e) => setSelectedCategory(e.target.value)} className="border px-3 py-2 mr-2">
          <option value="">Select category</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input className="border px-3 py-2 mr-2" value={subName} onChange={(e) => setSubName(e.target.value)} placeholder="Subcategory name" />
        <button className="bg-green-600 text-white px-4 py-2" onClick={handleCreateSub}>Create Subcategory</button>

        <div className="mt-4">
          <h3 className="font-semibold">Subcategories</h3>
          <ul>
            {subcategories.map((s) => (
              <li key={s.id} className="flex items-center gap-3">
                <span>{s.name} — <small className="text-gray-500">{s.category_name}</small></span>
                <button className="text-red-600" onClick={() => dispatch(deleteSubcategory(s.id))}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
