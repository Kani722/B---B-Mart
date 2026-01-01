import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/",
});

export const UserSignUp = async (data) => await API.post("/user/signup", data);
export const UserSignIn = async (data) => await API.post("/user/signin", data);

//Products
export const getAllProducts = async (filter) =>
  await API.get(`/products?${filter}`);

export const getProductDetails = async (id) => await API.get(`/products/${id}`);

export const updateProduct = async (id, data) =>
  await API.put(`/products/${id}`, data);

export const deleteProduct = async (id) =>
  await API.delete(`/products/${id}`);

//Cart

export const getCart = async (token) =>
  await API.get("/user/cart", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToCart = async (token, data) =>
  await API.post(`/user/cart/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteFromCart = async (token, data) =>
  await API.patch(`/user/cart/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const clearCart = async (token) =>
  await API.delete(`/user/cart/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

//Favourites

export const getFavourite = async (token) =>
  await API.get(`/user/favorite`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToFavourite = async (token, data) =>
  await API.post(`/user/favorite/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteFromFavourite = async (token, data) =>
  await API.patch(`/user/favorite/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

//Orders

export const placeOrder = async (token, data) =>
  await API.post(`/user/order/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getOrders = async (token) =>
  await API.get(`/user/order/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getOrderById = async (token, orderId) =>
  await API.get(`/user/order/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateOrder = async (token, orderId, data) =>
  await API.put(`/user/order/${orderId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteOrder = async (token, orderId) =>
  await API.delete(`/user/order/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

//Admin
export const getAllUsers = async (token) =>
  await API.get(`/user/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addProduct = async (token, data) =>
  await API.post(`/products/add`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateProductAdmin = async (token, id, data) =>
  await API.put(`/products/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteProductAdmin = async (token, id) =>
  await API.delete(`/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });