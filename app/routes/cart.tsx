import { getCart } from "../services/cartService";
import type { Route } from "./+types/cart";

export const loader = async () => {
  const cart = await getCart();
  return { cart: cart ?? [] };
};

const Cart = ({ loaderData }: Route.ComponentProps) => {
  const { cart } = loaderData;
  console.log("Cart items:", cart);
  return (
    <div
      data-testid="cart"
      className="py-24 flex-grow flex justify-center items-center"
    >
      Cart
    </div>
  );
};

export default Cart;
