import { useEffect, useState } from "react";

function ProductForm({ onSave, editingProduct, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  // When editing, prefill form
  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.price || formData.price <= 0)
      newErrors.price = "Valid price required";
    if (!formData.category) newErrors.category = "Category is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;//this means we have validation errors

    onSave({                  //if no validation errors save
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock || 0),
    });

    // reset after add
    if (!editingProduct) {
      setFormData({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 border rounded mb-6">
      <h2 className="font-bold mb-4">
        {editingProduct ? "Edit Product" : "Add Product"}
      </h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="border p-2 w-full mb-1"
      />
      {errors.name && <p className="text-red-500">{errors.name}</p>}

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        className="border p-2 w-full mb-1"
      />
      {errors.price && <p className="text-red-500">{errors.price}</p>}

      <input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        className="border p-2 w-full mb-1"
      />
      {errors.category && <p className="text-red-500">{errors.category}</p>}

      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
        className="border p-2 w-full mb-1"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      <div className="flex gap-2">
        <button className="bg-blue-500 text-white px-4 py-2">
          {editingProduct ? "Update" : "Add"}
        </button>
        {editingProduct && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;
