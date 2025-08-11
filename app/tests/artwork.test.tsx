import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useNavigate } from "react-router";
import { createRoutesStub } from "react-router";
import { URLSearchParams } from "node:url";
import type { Artwork as ArtworkType } from "../types";
import type { Route } from "../routes/+types/artwork";
import Artwork, { loader, action } from "../routes/artwork";
import { artworkMockData, newItemMockData } from "./mockData";

vi.mock("../services/artworkService", () => ({
  findArtworkById: vi.fn(),
}));

vi.mock("../services/cartService", () => ({
  addToCart: vi.fn(),
}));

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

vi.stubGlobal("URLSearchParams", URLSearchParams);

const createArtworkStub = (artworkMockData: ArtworkType) =>
  createRoutesStub([
    {
      path: "/artworks/:id",
      Component: Artwork,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        artwork: artworkMockData,
        networkStatus: 7,
        loading: false,
      }),
      action: () =>
        new Response(null, {
          status: 302,
          headers: { Location: "/artworks/129884" },
        }),
    },
  ]);

describe("Artwork Route", () => {
  describe("loader", () => {
    test("calls data service and returns artwork by id", async () => {
      const { findArtworkById } = await import("../services/artworkService");

      vi.mocked(findArtworkById).mockResolvedValue(artworkMockData);

      const result = await loader({
        params: { id: "129884" },
      } as Route.LoaderArgs);

      expect(findArtworkById).toHaveBeenCalledWith(129884);
      expect(result).toEqual({
        artwork: artworkMockData,
      });
    });

    test("throws 404 when artwork not found", async () => {
      const { findArtworkById } = await import("../services/artworkService");

      vi.mocked(findArtworkById).mockResolvedValue(null);

      try {
        await loader({ params: { id: "999" } } as Route.LoaderArgs);
        expect.fail("Expected loader to throw a Response");
      } catch (error) {
        expect(error).toBeInstanceOf(Response);
        expect((error as Response).status).toBe(404);
        expect(await (error as Response).text()).toBe("Not Found");
      }
    });
  });

  describe("action", () => {
    test("adds item to shopping cart", async () => {
      const { addToCart } = await import("../services/cartService");

      const formData = new FormData();
      formData.append("id", newItemMockData.id);
      formData.append("title", newItemMockData.title);
      formData.append("artist", newItemMockData.artist);
      formData.append("image", JSON.stringify(newItemMockData.image));
      formData.append("size", JSON.stringify(newItemMockData.size));
      formData.append("quantity", String(newItemMockData.quantity));

      vi.mocked(addToCart).mockResolvedValue([newItemMockData]);

      const mockRequest = {
        formData: vi.fn().mockResolvedValue(formData),
      } as unknown as Request;

      const result = await action({
        params: { id: "1" },
        request: mockRequest,
      } as Route.ActionArgs);

      expect(addToCart).toHaveBeenCalledWith(
        expect.objectContaining({
          title: newItemMockData.title,
          artist: newItemMockData.artist,
          image: newItemMockData.image,
          size: newItemMockData.size,
          quantity: 1,
        })
      );
      expect(result).toEqual([newItemMockData]);
    });
  });

  describe("<Artwork />", () => {
    test("renders route", async () => {
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(() => {
        expect(
          screen.getByTestId(`artwork-${artworkMockData.id}`)
        ).toBeInTheDocument();
        expect(screen.getByTestId("artwork-title")).toBeInTheDocument();
        expect(
          screen.getByText(`By ${artworkMockData.artist}`)
        ).toBeInTheDocument();

        expect(screen.getByTestId("artwork-description")).toBeInTheDocument();
        expect(
          screen.getByText(
            `Customer Reviews (${artworkMockData.reviews.length})`
          )
        ).toBeInTheDocument();
      });
    });

    test("displays 'no description' when artwork has no description", async () => {
      const Stub = createArtworkStub({
        ...artworkMockData,
        description: null,
      });

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(() => {
        expect(
          screen.getByText("No description available")
        ).toBeInTheDocument();
      });
    });

    test("displays full screen view, when image is clicked", async () => {
      const user = userEvent.setup();
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);
      await waitFor(async () => {
        await user.click(screen.getByTestId("fullscreen-view-button"));

        expect(screen.getByTestId("fullscreen-image")).toHaveAttribute(
          "src",
          artworkMockData.image.uri
        );
      });
    });

    test("highlights first size option at page load", async () => {
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(() => {
        const sizeOption = screen.getAllByTestId("size-option");
        expect(sizeOption[0]).toHaveAttribute("id", "selected-size");
      });
    });

    test("chooses selected size option", async () => {
      const user = userEvent.setup();
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(async () => {
        const sizeOption = screen.getAllByTestId("size-option");
        await user.click(sizeOption[1]);
        expect(sizeOption[0]).not.toHaveAttribute("id", "selected-size");
        expect(sizeOption[1]).toHaveAttribute("id", "selected-size");
        expect(screen.getByTestId("artwork-price")).toHaveTextContent(
          `${artworkMockData.sizes[1].price} €`
        );
      });
    });

    test("navigates back to artworks page on back button click", async () => {
      const user = userEvent.setup();
      const navigate = vi.fn();
      vi.mocked(useNavigate).mockReturnValue(navigate);

      const Stub = createArtworkStub(artworkMockData);
      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(async () => {
        await user.click(screen.getByTestId("back-button"));
        expect(navigate).toHaveBeenCalledWith("/artworks");
      });
    });

    test("displays latest item modal, when item is added to cart", async () => {
      const user = userEvent.setup();
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(async () => {
        await user.click(screen.getByTestId("add-to-cart-button"));

        expect(screen.getByTestId("latest-item-modal")).toBeInTheDocument();
      });
    });

    test("closes latest item modal on close button click", async () => {
      const user = userEvent.setup();
      const Stub = createArtworkStub(artworkMockData);

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(async () => {
        await user.click(screen.getByTestId("add-to-cart-button"));
        expect(screen.getByTestId("latest-item-modal")).toBeInTheDocument();
      });

      await user.click(screen.getByTestId("continue-shopping-button"));

      await waitFor(() => {
        expect(
          screen.queryByTestId("latest-item-modal")
        ).not.toBeInTheDocument();
      });
    });

    test("navigates to cart page when checkout button is clicked", async () => {
      const user = userEvent.setup();
      const navigate = vi.fn();
      vi.mocked(useNavigate).mockReturnValue(navigate);

      const Stub = createArtworkStub(artworkMockData);
      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(async () => {
        await user.click(screen.getByTestId("add-to-cart-button"));
        expect(screen.getByTestId("latest-item-modal")).toBeInTheDocument();
      });

      await user.click(screen.getByTestId("checkout-button"));

      expect(navigate).toHaveBeenCalledWith("/cart");
    });
  });
});
