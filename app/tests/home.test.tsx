import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Home, { loader } from "../routes/home";
import { featuredArtworksMockData } from "./mockData";

vi.mock("../services/artworkService", () => ({
  featuredArtworks: vi.fn(),
}));

const createHomeStub = () =>
  createRoutesStub([
    {
      path: "/home",
      Component: Home,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        featuredArt: featuredArtworksMockData,
        networkStatus: 7,
        loading: false,
      }),
    },
  ]);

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

  test("renders route", async () => {
    const Stub = createHomeStub();

    render(<Stub initialEntries={["/home"]} />);

    await waitFor(() => {
      expect(screen.getByTestId("home")).toBeInTheDocument();
    });
  });
});
