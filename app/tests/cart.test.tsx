import { describe, test, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Cart from "../routes/cart";

const createCartStub = () =>
  createRoutesStub([
    {
      path: "/cart",
      Component: Cart,
      HydrateFallback: () => <div>Loading...</div>,
    },
  ]);

describe("<Artworks />", () => {
  test("renders route", async () => {
    const Stub = createCartStub();

    render(<Stub initialEntries={["/cart"]} />);

    await waitFor(() => {
      expect(screen.getByTestId("cart")).toBeInTheDocument();
    });
  });
});
