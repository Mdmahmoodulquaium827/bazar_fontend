import { auth } from "../components/firebase";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export function normalizeProduct(product) {
  if (!product) return product;
  return {
    ...product,
    id: product._id || product.id,
    _id: product._id || product.id,
  };
}

export async function apiRequest(path, options = {}) {
  const { authRequired = false, headers = {}, body, ...rest } = options;

  const finalHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    finalHeaders.Authorization = `Bearer ${token}`;
  } else if (authRequired) {
    throw new Error("Please sign in to continue.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...rest,
    headers: finalHeaders,
    body:
      body !== undefined && typeof body !== "string"
        ? JSON.stringify(body)
        : body,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = Array.isArray(payload.meta)
      ? payload.meta.join(", ")
      : Array.isArray(payload.errors)
        ? payload.errors.join(", ")
        : "";
    throw new Error(
      detail
        ? `${payload.message || "Request failed"}: ${detail}`
        : payload.message || `Request failed (${response.status})`
    );
  }

  return payload;
}

// Products
export async function getProducts(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });
  const qs = search.toString();
  const payload = await apiRequest(`/products${qs ? `?${qs}` : ""}`);
  return {
    products: (payload.data || []).map(normalizeProduct),
    pagination: payload.pagination || null,
  };
}

export async function getProductById(id) {
  const payload = await apiRequest(`/products/${id}`);
  return normalizeProduct(payload.data);
}

// Cart (auth required)
export async function fetchCart() {
  const payload = await apiRequest("/cart", { authRequired: true });
  return payload.data;
}

export async function addCartItemApi(productId, quantity = 1, size = "Small") {
  const payload = await apiRequest("/cart/items", {
    method: "POST",
    authRequired: true,
    body: { productId, quantity, size },
  });
  return payload.data;
}

export async function updateCartItemApi(itemOrProductId, quantity) {
  const payload = await apiRequest(`/cart/items/${itemOrProductId}`, {
    method: "PATCH",
    authRequired: true,
    body: { quantity },
  });
  return payload.data;
}

export async function removeCartItemApi(itemOrProductId) {
  const payload = await apiRequest(`/cart/items/${itemOrProductId}`, {
    method: "DELETE",
    authRequired: true,
  });
  return payload.data;
}

export async function clearCartApi() {
  const payload = await apiRequest("/cart", {
    method: "DELETE",
    authRequired: true,
  });
  return payload.data;
}

// Wishlist (auth required)
export async function fetchWishlist() {
  const payload = await apiRequest("/wishlist", { authRequired: true });
  return payload.data;
}

export async function toggleWishlistApi(productId) {
  const payload = await apiRequest("/wishlist/toggle", {
    method: "POST",
    authRequired: true,
    body: { productId },
  });
  return payload.data;
}

// Orders (auth required)
export async function createOrderApi(orderData) {
  const payload = await apiRequest("/orders", {
    method: "POST",
    authRequired: true,
    body: orderData,
  });
  return payload.data;
}

export async function getMyOrdersApi() {
  const payload = await apiRequest("/orders/my", { authRequired: true });
  return payload.data || [];
}

export async function getOrderByIdApi(id) {
  const payload = await apiRequest(`/orders/${id}`, { authRequired: true });
  return payload.data;
}

// User profile & prefs (auth required)
export async function getMyProfileApi() {
  const payload = await apiRequest("/users/me", { authRequired: true });
  return payload.data;
}

export async function updateMyProfileApi(data) {
  const payload = await apiRequest("/users/me", {
    method: "PATCH",
    authRequired: true,
    body: data,
  });
  return payload.data;
}

// Contact (public)
export async function submitContactMessageApi(data) {
  const payload = await apiRequest("/contact", {
    method: "POST",
    body: data,
  });
  return payload.data;
}
