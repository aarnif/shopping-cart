import type { Route } from "./+types/cart";
import type { ShoppingCartItem } from "../types";
import type { Image, Size } from "../types";
import { getCart, addToCart, removeFromCart } from "../services/cartService";
import {
  FaMinus,
  FaPlus,
  FaArrowRightLong,
  FaExclamation,
} from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useFetcher } from "react-router";
import { useState } from "react";

export const loader = async () => {
  const cart = await getCart();
  return { cart: cart ?? [] };
};

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const operation = formData.get("operation");

  if (operation === "increase") {
    const newItem = {
      id: formData.get("id") as string,
      title: formData.get("title") as string,
      artist: formData.get("artist") as string,
      image: JSON.parse(formData.get("image") as string) as Image,
      size: JSON.parse(formData.get("size") as string) as Size,
      quantity: Number(formData.get("quantity")),
    };
    return addToCart(newItem);
  } else if (operation === "decrease") {
    const itemId = formData.get("id") as string;
    return removeFromCart(itemId);
  }
};

const CartItem = ({ item }: { item: ShoppingCartItem }) => {
  const { id, title, artist, image, size, quantity } = item;
  const fetcher = useFetcher();

  return (
    <div
      key={id}
      data-testid={`cart-item-${id}`}
      className="w-full bg-white dark:bg-slate-800 rounded-lg shadow-xl"
    >
      <div className="p-4 flex flex-col gap-4">
        <div className="w-full flex justify-between gap-4">
          <div className="flex-grow">
            <img
              className="w-auto max-h-[150px] md:max-h-[190px] xl:max-h-[230px] object-contain"
              src={image.uri}
              alt={title}
            />
          </div>
          <div className="flex flex-col justify-center items-start gap-2">
            <div className="flex flex-col justify-start items-start">
              <div>
                <h2 className="text-slate-900 dark:text-slate-100 text-sm md:text-base xl:text-lg font-bold font-oswald">
                  {title}
                </h2>
              </div>
              <h3 className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base italic">
                by {artist}
              </h3>
            </div>
            <div>
              <div className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base">
                {`${size.width} x ${size.height} cm`}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-between items-center">
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-full shadow-lg">
            <fetcher.Form method="post">
              <input type="hidden" name="operation" value="decrease" />
              <input type="hidden" name="id" value={id} />
              <button
                data-testid={`cart-item-${id}-decrease`}
                className="w-6 h-6 flex justify-center items-center rounded-l-full cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600 active:bg-slate-200 dark:active:bg-slate-600 active:inset-shadow-sm transition-all duration-300 ease-in-out"
              >
                <FaMinus className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current text-slate-700 dark:text-slate-200" />
              </button>
            </fetcher.Form>
            <div
              key={quantity}
              data-testid={`cart-item-${id}-quantity`}
              className="w-5 h-6 md:w-6 flex justify-center items-center text-sm md:text-base text-slate-700 dark:text-slate-200 font-medium animate-zoom-in-and-out"
            >
              {quantity}
            </div>
            <fetcher.Form method="post">
              <input type="hidden" name="operation" value="increase" />
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="title" value={title} />
              <input type="hidden" name="artist" value={artist} />
              <input type="hidden" name="image" value={JSON.stringify(image)} />
              <input type="hidden" name="size" value={JSON.stringify(size)} />
              <input type="hidden" name="quantity" value="1" />
              <button
                data-testid={`cart-item-${id}-increase`}
                className="w-6 h-6 flex justify-center items-center rounded-r-full cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600 active:bg-slate-200 dark:active:bg-slate-600 active:inset-shadow-sm transition-all duration-300 ease-in-out"
              >
                <FaPlus className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current text-slate-700 dark:text-slate-200" />
              </button>
            </fetcher.Form>
          </div>
          <div className="text-center text-slate-700 dark:text-slate-200 text-sm md:text-base xl:text-lg font-bold">
            {quantity * size.price} €
          </div>
        </div>
      </div>
    </div>
  );
};

const AlertModal = ({
  setIsAlertModalOpen,
}: {
  setIsAlertModalOpen: (isOpen: boolean) => void;
}) => {
  return (
    <motion.div
      key={"overlay"}
      className="z-10 fixed inset-0 bg-black/50 flex justify-center items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        key={"alertModal"}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
        className="bg-yellow-50 rounded-lg border-t border-yellow-900"
      >
        <div
          data-testid="alert-modal"
          className="w-full p-4 md:p-6 flex flex-col gap-4"
        >
          <div className="flex justify-start items-center gap-3">
            <div className="w-8.5 h-8.5 md:w-10 md:h-10 flex justify-center items-center rounded-full bg-yellow-300">
              <div className="w-6 h-6 md:w-7 md:h-7 flex justify-center items-center rounded-full bg-yellow-100 border-2 border-yellow-400">
                <FaExclamation className="w-4 h-4 md:w-4.5 md:h-4.5 text-yellow-900 fill-current" />
              </div>
            </div>
            <h2 className="text-center text-yellow-900 text-lg md:text-xl font-semibold">
              Alert!
            </h2>
          </div>
          <div className="self-stretch h-12 text-yellow-700 text-sm md:text-base">
            The checkout process is not implemented!
          </div>

          <button
            data-testid="close-modal-button"
            className="w-full px-4 py-2 bg-yellow-200 rounded-lg border border-yellow-200 shadow-xl flex justify-center items-center text-yellow-900 cursor-pointer text-sm md:text-base xl:text-lg font-bold
              hover:bg-yellow-300 active:bg-yellow-300 active:border-yellow-400 active:inset-shadow-sm transition-all duration-300 ease-in-out"
            onClick={() => setIsAlertModalOpen(false)}
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Cart = ({ loaderData }: Route.ComponentProps) => {
  const { cart } = loaderData;
  const navigate = useNavigate();
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);

  const totalItemsCost: number = cart.reduce(
    (acc, item) => acc + item.quantity * item.size.price,
    0,
  );
  const shippingCost: number = 9.99;

  return (
    <div
      data-testid="cart"
      className="py-24 md:py-28 xl:py-32 flex-grow text-slate-900 dark:text-slate-200 flex justify-center bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="w-full max-w-[1200px] flex flex-col items-center gap-4 p-4">
        {!cart.length ? (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-slate-700 dark:text-slate-300 text-base xl:text-lg font-medium">
                Looks like your cart is still empty.
              </h2>
            </div>
            <button
              data-testid="start-shopping-button"
              className="w-full max-w-[200px] flex justify-center items-center gap-2 border border-rose-700 bg-rose-700 dark:border-rose-600 dark:bg-rose-600 py-2 px-4 text-white font-bold text-sm md:text-base xl:text-lg rounded-full shadow-[0px_2px] shadow-rose-950 dark:shadow-rose-900 cursor-pointer hover:bg-rose-800 hover:border-rose-800 dark:hover:bg-rose-700 dark:hover:border-rose-700 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out"
              onClick={() => void navigate("/artworks")}
            >
              Start Shopping
              <FaArrowRightLong className="w-5 h-5 xl:w-6 xl:h-6 text-white fill-current" />
            </button>
          </div>
        ) : (
          <>
            <h1 className="w-full text-center md:text-left text-lg xl:text-xl text-slate-900 dark:text-slate-100 font-bold font-oswald">
              Cart
            </h1>
            <div className="w-full flex flex-col md:flex-row md:justify-center gap-4">
              <div className="w-full flex flex-col gap-4">
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              <div className="w-full md:max-w-[300px]">
                <div
                  data-testid="order-summary"
                  className="p-4 flex flex-col items-center gap-4 bg-white dark:bg-slate-800 rounded-lg shadow-xl"
                >
                  <h2 className="text-center text-slate-800 dark:text-slate-100 font-bold ">
                    Order Summary
                  </h2>
                  <div className="w-full flex flex-col gap-2">
                    <div className="w-full flex justify-between">
                      <p className="text-center text-slate-700 dark:text-slate-300 text-sm md:text-base">
                        Items
                      </p>
                      <p
                        data-testid="total-cost"
                        className="text-center text-slate-700 dark:text-slate-300 text-sm md:text-base"
                      >
                        {totalItemsCost} €
                      </p>
                    </div>
                    <div className="w-full flex justify-between">
                      <p className="text-center text-slate-700 dark:text-slate-300 text-sm md:text-base">
                        Shipping
                      </p>
                      <p className="text-center text-slate-700 dark:text-slate-300 text-sm md:text-base">
                        {shippingCost} €
                      </p>
                    </div>
                    <div className="w-full flex justify-between">
                      <p className="text-center text-slate-800 dark:text-slate-100 text-base md:text-lg font-semibold">
                        Total
                      </p>
                      <p className="text-center text-slate-800 dark:text-slate-100 text-base md:text-lg font-semibold">
                        {totalItemsCost + shippingCost} €
                      </p>
                    </div>
                  </div>
                  <button
                    data-testid="checkout-button"
                    className="w-full flex justify-center items-center gap-2 border border-rose-700 bg-rose-700 dark:border-rose-600 dark:bg-rose-600 py-2 px-4 text-white font-bold text-sm md:text-base xl:text-lg rounded-full shadow-[0px_2px] shadow-rose-950 dark:shadow-rose-900 cursor-pointer hover:bg-rose-800 hover:border-rose-800 dark:hover:bg-rose-700 dark:hover:border-rose-700 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out"
                    onClick={() => setIsAlertModalOpen(true)}
                  >
                    Checkout
                    <FaArrowRightLong className="w-4 h-4 md:w-4.5 md:h-4.5 xl:w-5 xl:h-5 text-white fill-current" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
        <AnimatePresence>
          {isAlertModalOpen && (
            <AlertModal setIsAlertModalOpen={setIsAlertModalOpen} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Cart;
