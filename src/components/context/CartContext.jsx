import { createContext, useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import {
  addCartItemApi,
  clearCartApi,
  fetchCart,
  fetchWishlist,
  removeCartItemApi,
  toggleWishlistApi,
  updateCartItemApi,
} from "../../api/client";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

const CART_STORAGE_KEY = "bazar_cart_v1";
const WISHLIST_STORAGE_KEY = "bazar_wishlist_v1";
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function mapServerCart(serverCart) {
  if (!serverCart?.items) return [];
  return serverCart.items
    .filter((entry) => entry.productId && typeof entry.productId === "object")
    .map((entry) => {
      const p = entry.productId;
      return {
        id: p._id,
        cartItemId: entry._id,
        name: p.title,
        title: p.title,
        price: Number(p.price || 0),
        image: p.thumbnail,
        thumbnail: p.thumbnail,
        stock: p.stock,
        quantity: entry.quantity || 1,
        size: entry.size || "Small",
      };
    });
}

function mapServerWishlist(serverWishlist) {
  if (!serverWishlist?.productIds) return [];
  return serverWishlist.productIds.map((p) =>
    typeof p === "object" && p?._id ? p._id : p
  );
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() =>
    readStorage(WISHLIST_STORAGE_KEY, [])
  );
  const [currentUser, setCurrentUser] = useState(null);
  const [syncingCart, setSyncingCart] = useState(false);

  // Persist guest cart & wishlist locally
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlist)
      );
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  const refreshCart = useCallback(async () => {
    if (!auth.currentUser) return [];
    const serverCart = await fetchCart();
    const mapped = mapServerCart(serverCart);
    setCart(mapped);
    return mapped;
  }, []);

  // Sync cart & wishlist when auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (!user) return;

      setSyncingCart(true);
      try {
        const guestCart = readStorage(CART_STORAGE_KEY, []);
        const validGuestItems = guestCart.filter(
          (item) => OBJECT_ID_REGEX.test(String(item.id)) && !item.cartItemId
        );

        for (const item of validGuestItems) {
          try {
            await addCartItemApi(
              String(item.id),
              item.quantity || 1,
              item.size || "Small"
            );
          } catch {
            // Skip items that no longer exist or lack stock
          }
        }

        const [serverCart, serverWishlist] = await Promise.all([
          fetchCart(),
          fetchWishlist(),
        ]);

        setCart(mapServerCart(serverCart));
        setWishlist(mapServerWishlist(serverWishlist));
      } catch (err) {
        console.warn("Backend cart/wishlist sync failed:", err.message);
      } finally {
        setSyncingCart(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const addToCart = useCallback(
    async (product, quantity = 1, size = "Small") => {
      const id = String(product.id || product._id);

      setCart((prev) => {
        const existing = prev.find((item) => String(item.id) === id);
        if (existing) {
          return prev.map((item) =>
            String(item.id) === id
              ? { ...item, quantity: (item.quantity || 1) + quantity, size }
              : item
          );
        }
        return [
          ...prev,
          {
            id,
            name: product.name || product.title,
            title: product.title || product.name,
            price: Number(product.price || 0),
            image: product.image || product.thumbnail,
            thumbnail: product.thumbnail || product.image,
            quantity,
            size,
          },
        ];
      });

      if (auth.currentUser && OBJECT_ID_REGEX.test(id)) {
        try {
          const updated = await addCartItemApi(id, quantity, size);
          setCart(mapServerCart(updated));
        } catch (err) {
          console.warn("Failed to sync addToCart:", err.message);
        }
      }
    },
    []
  );

  const updateCartQuantity = useCallback(async (productId, newQuantity) => {
    const id = String(productId);
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => String(item.id) !== id));
    } else {
      setCart((prev) =>
        prev.map((item) =>
          String(item.id) === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }

    if (auth.currentUser && OBJECT_ID_REGEX.test(id)) {
      try {
        const updated =
          newQuantity <= 0
            ? await removeCartItemApi(id)
            : await updateCartItemApi(id, newQuantity);
        setCart(mapServerCart(updated));
      } catch (err) {
        console.warn("Failed to sync updateCartQuantity:", err.message);
      }
    }
  }, []);

  const removeFromCart = useCallback(async (productId, index) => {
    const id = productId !== undefined ? String(productId) : undefined;
    setCart((prev) =>
      prev.filter((item, idx) =>
        id !== undefined && item.id !== undefined
          ? String(item.id) !== id
          : idx !== index
      )
    );

    if (auth.currentUser && id && OBJECT_ID_REGEX.test(id)) {
      try {
        const updated = await removeCartItemApi(id);
        setCart(mapServerCart(updated));
      } catch (err) {
        console.warn("Failed to sync removeFromCart:", err.message);
      }
    }
  }, []);

  const clearCartItems = useCallback(async () => {
    setCart([]);
    if (auth.currentUser) {
      try {
        await clearCartApi();
      } catch (err) {
        console.warn("Failed to sync clearCart:", err.message);
      }
    }
  }, []);

  const toggleWishlist = useCallback(async (productId) => {
    const id = String(productId);
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );

    if (auth.currentUser && OBJECT_ID_REGEX.test(id)) {
      try {
        const updated = await toggleWishlistApi(id);
        setWishlist(mapServerWishlist(updated));
      } catch (err) {
        console.warn("Failed to sync wishlist:", err.message);
      }
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        wishlist,
        toggleWishlist,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCartItems,
        refreshCart,
        currentUser,
        syncingCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
