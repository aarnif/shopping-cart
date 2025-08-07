import { describe, test, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Artworks from "../routes/artworks";

const createArtworksStub = () =>
  createRoutesStub([
    {
      path: "/artworks",
      Component: Artworks,
      HydrateFallback: () => <div>Loading...</div>,
    },
  ]);

describe("<Artworks />", () => {
  test("renders route", async () => {
    const Stub = createArtworksStub();

    render(<Stub initialEntries={["/artworks"]} />);

    await waitFor(() => {
      expect(screen.getByTestId("artworks")).toBeInTheDocument();
    });
  });
});
