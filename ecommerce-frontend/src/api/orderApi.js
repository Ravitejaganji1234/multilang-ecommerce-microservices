import axios from "./axios";

export const createOrder = (productId, quantity) =>
  axios.post("/orders/orders", {
    productId,
    quantity,
  });

export const getOrders = () =>
  axios.get("/orders/orders");
