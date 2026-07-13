import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import Home, { loader } from "../routes/home";
import { featuredArtworksMockData } from "./mockData";

const carouselMockData = featuredArtworksMockData.slice(0, 2);
const inAuctionMockData = featuredArtworksMockData.slice(2, 4);
const featuredMockData = featuredArtworksMockData.slice(4, 6);
const newArtistsMockData = featuredArtworksMockData.slice(6, 8);
const editorsPicksMockData = featuredArtworksMockData.slice(8, 10);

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
        featuredArt: {
          carousel: carouselMockData,
          inAuction: inAuctionMockData,
          featured: featuredMockData,
          newArtists: newArtistsMockData,
          editorsPicks: editorsPicksMockData,
        },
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

        vi.mocked(featuredArtworks).mockResolvedValue({
          carousel: carouselMockData,
          inAuction: inAuctionMockData,
          featured: featuredMockData,
          newArtists: newArtistsMockData,
          editorsPicks: editorsPicksMockData,
        });

        const result = await loader();

        expect(featuredArtworks).toHaveBeenCalledWith();
        expect(result).toEqual({
          featuredArt: {
            carousel: carouselMockData,
            inAuction: inAuctionMockData,
            featured: featuredMockData,
            newArtists: newArtistsMockData,
            editorsPicks: editorsPicksMockData,
          },
        });
      });
    });

    describe("<Home />", () => {
      test("renders route", async () => {
        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();

          const hero = screen.getByTestId("hero-content");
          expect(hero).toBeInTheDocument();
          expect(
            within(hero).getByRole("heading", { level: 1 }),
          ).toHaveTextContent("Find art that moves you.");
          expect(
            within(hero).getByRole("heading", { level: 2 }),
          ).toHaveTextContent(
            /We are\s+cultivators,\s+curators,\s+and\s+connoisseurs\s+of artistic expression\./i,
          );

          carouselMockData.forEach((artwork) => {
            const artworkElement = screen.getByTestId(`artwork-${artwork.id}`);
            expect(artworkElement).toHaveTextContent(artwork.title ?? "");
            expect(artworkElement).toHaveTextContent(artwork.artist ?? "");
            expect(artworkElement).toHaveTextContent(
              artwork.description?.slice(0, 140) ?? "No description available.",
            );
            expect(artworkElement).toHaveTextContent("More Details");
          });

          expect(screen.getByText("Finding Art")).toBeInTheDocument();
          expect(
            screen.getByText(
              "Discover unique artworks from emerging and established artists.",
            ),
          ).toBeInTheDocument();
          expect(screen.getByText("Bidding")).toBeInTheDocument();
          expect(
            screen.getByText(
              "Place your bids and let our team handle the auction process on your behalf.",
            ),
          ).toBeInTheDocument();
          expect(screen.getByText("Shipping")).toBeInTheDocument();
          expect(
            screen.getByText(
              "Secure and reliable delivery straight to your doorstep.",
            ),
          ).toBeInTheDocument();

          expect(screen.getByText("In Auction")).toBeInTheDocument();
          expect(screen.getByText("Featured")).toBeInTheDocument();
          expect(screen.getByText("New Artists")).toBeInTheDocument();
          expect(screen.getByText("Editors Picks")).toBeInTheDocument();

          inAuctionMockData.forEach((artwork) => {
            const artworkElement = screen.getByTestId(`artwork-${artwork.id}`);
            expect(artworkElement).toHaveTextContent(artwork.title ?? "");
            expect(artworkElement).toHaveTextContent(artwork.artist ?? "");
            expect(artworkElement).toHaveTextContent(
              artwork.startingPrice.toString() + " €",
            );
          });

          expect(screen.getByText("Explore Art Genres.")).toBeInTheDocument();
          expect(
            screen.getByText("Discover diverse artistic styles and movements."),
          ).toBeInTheDocument();
          expect(screen.getByText("Abstract")).toBeInTheDocument();
          expect(screen.getByText("Impressionism")).toBeInTheDocument();
          expect(screen.getByText("Modernism")).toBeInTheDocument();
          expect(screen.getByText("Surrealism")).toBeInTheDocument();
          expect(screen.getByText("Landscape")).toBeInTheDocument();
          expect(screen.getByText("Portrait")).toBeInTheDocument();
          expect(screen.getByText("Urban Scenes")).toBeInTheDocument();
          expect(screen.getByText("Religious / Symbolic")).toBeInTheDocument();
          expect(screen.getByText("Indigenous / Folk")).toBeInTheDocument();
          expect(screen.getByText("Realism")).toBeInTheDocument();

          expect(
            screen.getByText("Frequently Asked Questions"),
          ).toBeInTheDocument();
          expect(
            screen.getByText(
              "Find answers to common questions about our auction process and services",
            ),
          ).toBeInTheDocument();
          expect(screen.getByText("How do I place a bid?")).toBeInTheDocument();
          expect(
            screen.getByText("What payment methods do you accept?"),
          ).toBeInTheDocument();
          expect(
            screen.getByText("How does shipping work?"),
          ).toBeInTheDocument();
          expect(
            screen.getByText("Can I return an artwork if I'm not satisfied?"),
          ).toBeInTheDocument();
          expect(
            screen.getByText("How do you authenticate artworks?"),
          ).toBeInTheDocument();
          expect(
            screen.getByText("Are there any buyer's fees?"),
          ).toBeInTheDocument();
        });
      });

      test("navigates to artwork page when featured artwork link is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        const firstArtwork = featuredArtworksMockData[0];

        await user.click(screen.getByTestId(`artwork-${firstArtwork.id}`));

        expect(screen.getByText("Artwork page")).toBeInTheDocument();
      });

      test("shows featured artwork when featured artwork tab is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        await user.click(screen.getByRole("button", { name: "Featured" }));

        featuredMockData.forEach((artwork) => {
          const artworkElement = screen.getByTestId(`artwork-${artwork.id}`);
          expect(artworkElement).toHaveTextContent(artwork.title ?? "");
          expect(artworkElement).toHaveTextContent(artwork.artist ?? "");
          expect(artworkElement).toHaveTextContent(
            artwork.startingPrice.toString() + " €",
          );
        });
      });

      test("shows new artists artwork when new artists tab is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        await user.click(screen.getByRole("button", { name: "New Artists" }));

        newArtistsMockData.forEach((artwork) => {
          const artworkElement = screen.getByTestId(`artwork-${artwork.id}`);
          expect(artworkElement).toHaveTextContent(artwork.title ?? "");
          expect(artworkElement).toHaveTextContent(artwork.artist ?? "");
          expect(artworkElement).toHaveTextContent(
            artwork.startingPrice.toString() + " €",
          );
        });
      });

      test("shows editors picks artwork when editors picks tab is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        await user.click(screen.getByRole("button", { name: "Editors Picks" }));

        editorsPicksMockData.forEach((artwork) => {
          const artworkElement = screen.getByTestId(`artwork-${artwork.id}`);
          expect(artworkElement).toHaveTextContent(artwork.title ?? "");
          expect(artworkElement).toHaveTextContent(artwork.artist ?? "");
          expect(artworkElement).toHaveTextContent(
            artwork.startingPrice.toString() + " €",
          );
        });
      });

      test("shows answer when question is clicked", async () => {
        const user = userEvent.setup();

        const Stub = createHomeStub();

        render(<Stub initialEntries={["/"]} />);

        await screen.findByTestId("home");

        await user.click(
          screen.getByRole("button", { name: "How do I place a bid?" }),
        );

        expect(
          screen.getByText(
            "To place a bid, simply browse our featured artworks, " +
              "click on the piece you're interested in, and select 'Bid Here'. " +
              "You'll need to be signed in to place a bid. " +
              "Our team will handle the auction process on your behalf and notify you if your bid is successful.",
          ),
        ).toBeInTheDocument();
      });
    });
  });
});
