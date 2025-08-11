import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import type { Route } from "../routes/+types/artworks";
import Artworks, { loader, SearchForm } from "../routes/artworks";
import type { ArtworksConnection } from "../types";
import { Sort } from "../types";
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

      const result = await loader({
        request: new Request("http://localhost/"),
        searchParams: { q: null },
        context: {},
        params: {},
      } as Route.LoaderArgs);

      expect(allArtworks).toHaveBeenCalledWith({
        searchTerm: "",
        sort: Sort.Relevance,
        page: 0,
        limit: 30,
      });
      expect(result).toEqual({
        artworksConnection: allArtworksMockData,
        q: null,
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
      test("renders search form", async () => {
        const Stub = createArtworksStub(allArtworksMockData);

        render(<Stub initialEntries={["/artworks"]} />);

        await waitFor(() => {
          expect(
            screen.getByTestId("search-form-mobile-view")
          ).toBeInTheDocument();
        });
      });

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
      test("renders search form", async () => {
        const Stub = createArtworksStub(allArtworksMockData);

        render(<Stub initialEntries={["/artworks"]} />);

        await waitFor(() => {
          expect(
            screen.getByTestId("search-form-desktop-view")
          ).toBeInTheDocument();
        });
      });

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

    describe("<SearchForm />", () => {
      test("renders search input with correct value", () => {
        const Stub = createRoutesStub([
          {
            path: "/",
            Component: () => <SearchForm q="test" />,
          },
        ]);

        render(<Stub initialEntries={["/"]} />);

        const mobileView = screen.getByTestId("search-form-mobile-view");
        const desktopView = screen.getByTestId("search-form-desktop-view");

        expect(within(mobileView).getByTestId("search-input")).toHaveValue(
          "test"
        );
        expect(within(desktopView).getByTestId("search-input")).toHaveValue(
          "test"
        );
      });
    });
  });
});
