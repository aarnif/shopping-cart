import type { ShoppingCartItem } from "../types";

const cart: ShoppingCartItem[] = [];

export const getCart = (): Promise<ShoppingCartItem[] | null> => {
  return Promise.resolve(cart);
};

export const addToCart = (
  newItem: ShoppingCartItem
): Promise<ShoppingCartItem[]> => {
  const existingCartItemWithSameSizeAndTitle = cart.find(
    (item) =>
      newItem.title === item.title &&
      newItem.size.width === item.size.width &&
      newItem.size.height === item.size.height
  );

  if (existingCartItemWithSameSizeAndTitle) {
    existingCartItemWithSameSizeAndTitle.quantity += newItem.quantity;
  } else {
    cart.push(newItem);
  }

  return Promise.resolve(cart);
};

export const removeFromCart = (id: string): Promise<ShoppingCartItem[]> => {
  const itemIndex = cart.findIndex((item) => item.id === id);

  if (cart[itemIndex].quantity === 1) {
    cart.splice(itemIndex, 1);
  } else {
    cart[itemIndex].quantity -= 1;
  }

  return Promise.resolve(cart);
};
