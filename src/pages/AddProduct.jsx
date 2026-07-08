import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";
import { createProductApi } from "../services/api.js";
import { CATEGORIES } from "../utils/constants.js";

const initialForm = {
  name: "",
  category: "",
  brand: "",
  price: "",
  discountPercentage: "",
  stock: "",
  description: "",
  status: "Active",
};

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.category) newErrors.category = "Category is required";
    if (!form.price || Number(form.price) <= 0)
      newErrors.price = "Price must be greater than 0";
    if (form.stock === "" || Number(form.stock) < 0)
      newErrors.stock = "Stock cannot be negative";
    if (!image) newErrors.image = "Product image is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    formData.append("image", image);

    setLoading(true);
    try {
      await createProductApi(formData);
      toast.success("Product added successfully");
      navigate("/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar title="Add Product" subtitle="Create a new product listing" />
      <div className="p-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="card p-6 space-y-5">
          <div>
            <label className="label">Product Image *</label>
            <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-line h-40 cursor-pointer hover:border-signal-500 transition-colors overflow-hidden bg-void">
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <FiUploadCloud className="text-ash" size={28} />
                  <span className="text-sm text-ash">
                    Click to upload image
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
            {errors.image && (
              <p className="text-xs text-signal-400 mt-1">{errors.image}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Product Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input"
              />
              {errors.name && (
                <p className="text-xs text-signal-400 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="label">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="input"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-xs text-signal-400 mt-1">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label className="label">Brand</label>
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label className="label">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="input"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="label">Price (₹) *</label>
              <input
                type="number"
                step="0.01"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="input"
              />
              {errors.price && (
                <p className="text-xs text-signal-400 mt-1">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="label">Discount (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                name="discountPercentage"
                value={form.discountPercentage}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label className="label">Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                className="input"
              />
              {errors.stock && (
                <p className="text-xs text-signal-400 mt-1">{errors.stock}</p>
              )}
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="input"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? "Saving..." : "Add Product"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="btn-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
