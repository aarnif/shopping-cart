import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import type { Route } from "../routes/+types/artwork";
import Artwork, { loader } from "../routes/artwork";
import { artworkMockData } from "./mockData";

vi.mock("../services/artworkService", () => ({
  findArtworkById: vi.fn(),
}));

const createArtworkStub = () =>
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
          headers: { Location: "/artworks/1" },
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

  describe("<Artwork />", () => {
    test("renders route", async () => {
      const Stub = createArtworkStub();

      render(<Stub initialEntries={["/artworks/129884"]} />);

      await waitFor(() => {
        expect(
          screen.getByTestId(`artwork-${artworkMockData.id}`)
        ).toBeInTheDocument();
        expect(screen.getByTestId("art-work-title")).toBeInTheDocument();
        expect(
          screen.getByText(`By ${artworkMockData.artist}`)
        ).toBeInTheDocument();

        expect(screen.getByTestId("art-work-description")).toBeInTheDocument();
      });
    });

    test("displays full screen view, when image is clicked", async () => {
      const user = userEvent.setup();
      const Stub = createArtworkStub();

      render(<Stub initialEntries={["/artworks/129884"]} />);
      await waitFor(async () => {
        await user.click(screen.getByTestId("fullscreen-view-button"));

        expect(screen.getByTestId("fullscreen-image")).toHaveAttribute(
          "src",
          artworkMockData.image.uri
        );
      });
    });
  });
});
