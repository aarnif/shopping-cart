import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Artworks, { loader } from "../routes/artworks";
import type { ArtworksConnection } from "~/types";
import { allArtworksMockData } from "./mockData";

vi.mock("../services/artworkService", () => ({
  allArtworks: vi.fn(),
}));

vi.mock("../hooks/useInfiniteScroll", () => ({
  default: vi.fn(() => ({
    lastElementRef: vi.fn(),
    isLoading: false,
  })),
}));

const createArtworksStub = (mockData: ArtworksConnection) =>
  createRoutesStub([
    {
      path: "/artworks",
      Component: Artworks,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        artworksConnection: mockData,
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
        page: 1,
        limit: 20,
      });
      expect(result).toEqual({
        artworksConnection: allArtworksMockData,
        q: "",
      });
    });
  });

  describe("<Artworks />", () => {
    test("renders route", async () => {
      const Stub = createArtworksStub(allArtworksMockData);

      render(<Stub initialEntries={["/artworks"]} />);

      await waitFor(() => {
        expect(screen.getByTestId("artworks")).toBeInTheDocument();
      });
    });

    test("displays message when no artworks are found", async () => {
      const Stub = createArtworksStub({
        totalCount: 20,
        edges: [],
        pageInfo: {
          startCursor: 0,
          endCursor: 20,
          currentPage: 1,
          hasNextPage: false,
        },
      });

      render(<Stub initialEntries={["/artworks"]} />);

      await waitFor(() => {
        expect(screen.getByText("No artworks found")).toBeInTheDocument();
      });
    });

    describe("Mobile view", () => {
      test("renders artworks", async () => {
        const Stub = createArtworksStub(allArtworksMockData);

        render(<Stub initialEntries={["/artworks"]} />);

        await waitFor(() => {
          const artCardsMobileView = screen.queryAllByTestId(
            /art-item-.*-mobile-view/
          );
          expect(artCardsMobileView).toHaveLength(
            allArtworksMockData.edges.length
          );
        });
      });
    });

    describe("Desktop view", () => {
      test("renders artworks", async () => {
        const Stub = createArtworksStub(allArtworksMockData);

        render(<Stub initialEntries={["/artworks"]} />);

        await waitFor(() => {
          const artCardsDesktopView = screen.queryAllByTestId(
            /art-item-.*-desktop-view/
          );
          expect(artCardsDesktopView).toHaveLength(
            allArtworksMockData.edges.length
          );
        });
      });
    });
  });
});
