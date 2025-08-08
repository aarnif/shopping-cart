import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Artworks, { loader } from "../routes/artworks";
import { allArtworksMockData } from "./mockData";

vi.mock("../services/artworkService", () => ({
  allArtworks: vi.fn(),
}));

const createArtworksStub = () =>
  createRoutesStub([
    {
      path: "/artworks",
      Component: Artworks,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        artworks: allArtworksMockData,
        networkStatus: 7,
        loading: false,
      }),
    },
  ]);

describe("Artworks Route", () => {
  describe("loader", () => {
    test("calls data service and returns all artworks sorted by title", async () => {
      const { allArtworks } = await import("../services/artworkService");

      vi.mocked(allArtworks).mockResolvedValue(allArtworksMockData);

      const result = await loader();

      expect(allArtworks).toHaveBeenCalledWith({
        searchTerm: "",
        limit: 30,
      });
      expect(result).toEqual({
        artworks: allArtworksMockData,
        q: "",
      });
    });
  });

  describe("<Artworks />", () => {
    test("renders route", async () => {
      const Stub = createArtworksStub();

      render(<Stub initialEntries={["/artworks"]} />);

      await waitFor(() => {
        expect(screen.getByTestId("artworks")).toBeInTheDocument();
      });
    });
  });
});
