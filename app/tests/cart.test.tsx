import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Cart, { loader } from "../routes/cart";
import { shoppingCartMockData } from "./mockData";

vi.mock("../services/cartService", () => ({
  getCart: vi.fn(),
}));

const createCartStub = () =>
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
      const Stub = createCartStub();

      render(<Stub initialEntries={["/cart"]} />);

      await waitFor(() => {
        expect(screen.getByTestId("cart")).toBeInTheDocument();
      });
    });
  });
});
