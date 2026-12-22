import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import { useLanguage } from "./context/LanguageContext";

export default function ProductCardBtn({ product }) {
  const { cart, setCart } = useContext(CartContext);
  const { t } = useLanguage();

  const cartItem = cart.find((item) => item.id === product.id);
  const count = cartItem?.quantity || 0;

  const increase = (e) => {
    e.stopPropagation();
    if (cartItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const decrease = (e) => {
    e.stopPropagation();
    if (count === 1) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    }
  };

  if (count === 0) {
    return (
      <button
        type="button"
        onClick={increase}
        className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 active:scale-[0.99] text-white text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition-all duration-200 cursor-pointer"
      >
        {t("common.addToCart")}
      </button>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex items-center justify-between w-full px-2 py-1.5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)]"
    >
      <button
        type="button"
        onClick={decrease}
        aria-label={`Decrease quantity of ${product.name}`}
        className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center text-lg font-medium transition cursor-pointer"
      >
        −
      </button>

      <span className="text-sm font-semibold tabular-nums">
        {count} {t("common.inCartCount")}
      </span>

      <button
        type="button"
        onClick={increase}
        aria-label={`Increase quantity of ${product.name}`}
        className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center text-lg font-medium transition cursor-pointer"
      >
        +
      </button>
    </div>
  );
}
