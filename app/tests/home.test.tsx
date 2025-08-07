import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useNavigate } from "react-router";
import { createRoutesStub } from "react-router";
import Home, { loader } from "../routes/home";
import { URLSearchParams } from "node:url";
import { featuredArtworksMockData } from "./mockData";

const firstArtwork = featuredArtworksMockData[0];

vi.stubGlobal("URLSearchParams", URLSearchParams);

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
          const mobileContent = screen.getByTestId("mobile-content");
          const desktopContent = screen.getByTestId("desktop-content");
          expect(mobileContent).toBeInTheDocument();
          expect(desktopContent).toBeInTheDocument();
          expect(
            within(mobileContent).getByTestId("hero-content")
          ).toBeInTheDocument();
          expect(
            within(desktopContent).getByTestId("hero-content")
          ).toBeInTheDocument();
        });
      });

      describe("Mobile view", () => {
        test("navigates to artworks page on hero button click", async () => {
          const navigate = vi.fn();
          vi.mocked(useNavigate).mockReturnValue(navigate);

          const user = userEvent.setup();

          const Stub = createHomeStub();

          render(<Stub initialEntries={["/"]} />);

          await waitFor(async () => {
            await user.click(
              within(screen.getByTestId("mobile-content")).getByTestId(
                "hero-buy-button"
              )
            );
            expect(navigate).toHaveBeenCalledWith("/artworks");
          });
        });

        test("navigates to single artworks page on featured art work button click", async () => {
          const navigate = vi.fn();
          vi.mocked(useNavigate).mockReturnValue(navigate);

          const user = userEvent.setup();

          const Stub = createHomeStub();

          render(<Stub initialEntries={["/"]} />);

          await waitFor(async () => {
            await user.click(
              within(screen.getByTestId("mobile-content")).getByTestId(
                `artwork-${firstArtwork.id}-buy-button`
              )
            );
            expect(navigate).toHaveBeenCalledWith(
              `/artworks/${firstArtwork.id}`
            );
          });
        });
      });

      describe("Desktop view", () => {
        test("navigates to artworks page on hero button click", async () => {
          const navigate = vi.fn();
          vi.mocked(useNavigate).mockReturnValue(navigate);

          const user = userEvent.setup();

          const Stub = createHomeStub();

          render(<Stub initialEntries={["/"]} />);

          await waitFor(async () => {
            await user.click(
              within(screen.getByTestId("desktop-content")).getByTestId(
                "hero-buy-button"
              )
            );
            expect(navigate).toHaveBeenCalledWith("/artworks");
          });
        });

        test("navigates to single artworks page on featured art work button click", async () => {
          const navigate = vi.fn();
          vi.mocked(useNavigate).mockReturnValue(navigate);

          const user = userEvent.setup();

          const Stub = createHomeStub();

          render(<Stub initialEntries={["/"]} />);

          await waitFor(async () => {
            await user.click(
              within(screen.getByTestId("desktop-content")).getByTestId(
                `artwork-${firstArtwork.id}-buy-button`
              )
            );
            expect(navigate).toHaveBeenCalledWith(
              `/artworks/${firstArtwork.id}`
            );
          });
        });
      });
    });
  });
});
