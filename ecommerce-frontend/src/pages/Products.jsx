import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import { createOrder } from "../api/orderApi";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data));
  }, []);

  const handleOrder = async (productId) => {
    await createOrder(productId, 1);
    alert("Order placed!");
  };

  return (
    <div className="p-10 grid grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOrder={handleOrder}
        />
      ))}
    </div>
  );
};

export default Products;
