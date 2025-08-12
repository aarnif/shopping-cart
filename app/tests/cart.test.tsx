import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useNavigate } from "react-router";
import { createRoutesStub } from "react-router";
import type { ShoppingCartItem } from "../types";
import Cart, { loader } from "../routes/cart";
import { shoppingCartMockData } from "./mockData";

vi.mock("../services/cartService", () => ({
  getCart: vi.fn(),
  addToCart: vi.fn(),
  removeFromCart: vi.fn(),
}));

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const createCartStub = (shoppingCartMockData: ShoppingCartItem[]) =>
  createRoutesStub([
    {
      path: "/cart",
      Component: Cart,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        cart: shoppingCartMockData,
        networkStatus: 7,
        loading: false,
      }),
    },
  ]);

describe("Cart Route", () => {
  describe("loader", () => {
    test("returns empty array when cart is null", async () => {
      const { getCart } = await import("../services/cartService");
      vi.mocked(getCart).mockResolvedValue(null);
      const result = await loader();
      await waitFor(() => {
        expect(getCart).toHaveBeenCalledWith();
        expect(result).toEqual({ cart: [] });
      });
    });

    test("returns cart with items", async () => {
      const { getCart } = await import("../services/cartService");
      vi.mocked(getCart).mockResolvedValue(shoppingCartMockData);
      const result = await loader();
      await waitFor(() => {
        expect(getCart).toHaveBeenCalledWith();
        expect(result).toEqual({ cart: shoppingCartMockData });
      });
    });
  });

  describe("<Cart />", () => {
    test("renders route", async () => {
      const Stub = createCartStub([]);

      render(<Stub initialEntries={["/cart"]} />);

      await waitFor(() => {
        expect(screen.getByTestId("cart")).toBeInTheDocument();
      });
    });

    test("displays empty cart message and link to artworks", async () => {
      const user = userEvent.setup();
      const navigate = vi.fn();
      vi.mocked(useNavigate).mockReturnValue(navigate);

      const Stub = createCartStub([]);

      render(<Stub initialEntries={["/cart"]} />);

      await waitFor(() => {
        expect(
          screen.getByText("Looks like your cart is still empty.")
        ).toBeInTheDocument();
        expect(screen.getByTestId("start-shopping-button")).toBeInTheDocument();
        expect(screen.queryByTestId("order-summary")).not.toBeInTheDocument();
      });

      await user.click(screen.getByTestId("start-shopping-button"));
      expect(navigate).toHaveBeenCalledWith("/artworks");
    });

    test("displays cart items when shopping cart is not empty", async () => {
      const totalPrice = shoppingCartMockData.reduce(
        (acc, item) => acc + item.size.price * item.quantity,
        0
      );
      const shippingCost = 9.99;
      const Stub = createCartStub(shoppingCartMockData);

      render(<Stub initialEntries={["/cart"]} />);

      await waitFor(() => {
        expect(screen.getByTestId("cart")).toBeInTheDocument();
        expect(screen.getByText("Cart")).toBeInTheDocument();
      });

      const shoppingCartItems = screen.queryAllByTestId(/^cart-item-\d+$/);
      expect(shoppingCartItems).toHaveLength(shoppingCartMockData.length);
      expect(screen.getByTestId("order-summary")).toBeInTheDocument();
      expect(
        screen.getByText(`${totalPrice + shippingCost} €`)
      ).toBeInTheDocument();
    });
  });
});
