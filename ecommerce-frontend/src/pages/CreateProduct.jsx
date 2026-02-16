import { useState } from "react";
import axios from "../api/axios";

const CreateProduct = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/products/products", {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
    });

    alert("Product created!");
    setForm({ name: "", description: "", price: "" });
  };

  return (
    <div className="p-10 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-xl w-96"
      >
        <h2 className="text-xl mb-6 text-center">Create Product</h2>

        <input
          name="name"
          value={form.name}
          placeholder="Product Name"
          className="w-full mb-4 p-3 rounded bg-black/30"
          onChange={handleChange}
        />

        <input
          name="description"
          value={form.description}
          placeholder="Description"
          className="w-full mb-4 p-3 rounded bg-black/30"
          onChange={handleChange}
        />

        <input
          name="price"
          value={form.price}
          placeholder="Price"
          type="number"
          className="w-full mb-6 p-3 rounded bg-black/30"
          onChange={handleChange}
        />

        <button className="w-full bg-indigo-500 py-2 rounded hover:bg-indigo-600">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
