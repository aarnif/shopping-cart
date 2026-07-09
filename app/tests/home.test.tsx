import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import Home, { loader } from "../routes/home";
import { featuredArtworksMockData } from "./mockData";

Element.prototype.scrollIntoView = vi.fn();

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

vi.mock("../services/artworkService", () => ({
  featuredArtworks: vi.fn(),
}));

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const createHomeStub = () =>
  createRoutesStub([
    {
      path: "/",
      Component: Home,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        featuredArt: featuredArtworksMockData,
        networkStatus: 7,
        loading: false,
      }),
    },
    {
      path: "/artworks/:id",
      Component: () => <div>Artwork page</div>,
    },
  ]);

describe("Home Route", () => {
  describe("<Home />", () => {
    describe("loader", () => {
      test("calls artwork service and returns featured artworks", async () => {
        const { featuredArtworks } = await import("../services/artworkService");

        vi.mocked(featuredArtworks).mockResolvedValue(featuredArtworksMockData);

        const result = await loader();

        expect(featuredArtworks).toHaveBeenCalledWith();
        expect(result).toEqual({
          featuredArt: featuredArtworksMockData,
        });
      });
    });

    describe("<Home />", () => {
      test("renders route", async () => {
        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
          expect(screen.getByTestId("hero-content")).toBeInTheDocument();
          expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Find art that moves you.",
          );
          expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
            /We are\s+cultivators,\s+curators,\s+and\s+connoisseurs\s+of artistic expression\./i,
          );
          featuredArtworksMockData.forEach((artwork) => {
            expect(screen.getByText(artwork.title ?? "")).toBeInTheDocument();
          });
        });
      });

      test("navigates to artwork page when featured artwork link is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        const firstArtwork = featuredArtworksMockData[0];

        await user.click(
          screen.getByRole("link", { name: firstArtwork.title ?? "" }),
        );

        expect(screen.getByText("Artwork page")).toBeInTheDocument();
      });
    });
  });
});
