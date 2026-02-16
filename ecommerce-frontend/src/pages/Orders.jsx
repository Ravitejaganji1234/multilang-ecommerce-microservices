import { useEffect, useState } from "react";
import { getOrders } from "../api/orderApi";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders().then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-2xl mb-6">Your Orders</h2>
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white/10 p-4 rounded-lg"
          >
            Order #{order.id} — {order.status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
