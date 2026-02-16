const ProductCard = ({ product, onOrder }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg hover:scale-105 transition">
      <h2 className="text-xl font-semibold mb-2">
        {product.name}
      </h2>
      <p className="text-gray-300 mb-4">
        ₹ {product.price}
      </p>
      <button
        onClick={() => onOrder(product.id)}
        className="bg-indigo-500 px-4 py-2 rounded hover:bg-indigo-600"
      >
        Order
      </button>
    </div>
  );
};

export default ProductCard;
