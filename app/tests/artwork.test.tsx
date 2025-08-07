import { describe, test, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Artwork from "../routes/artwork";

const createArtworkStub = () =>
  createRoutesStub([
    {
      path: "/artworks/:id",
      Component: Artwork,
      HydrateFallback: () => <div>Loading...</div>,
    },
  ]);

describe("<Artwork />", () => {
  test("renders route", async () => {
    const Stub = createArtworkStub();

    render(<Stub initialEntries={["/artworks/1"]} />);

    await waitFor(() => {
      expect(screen.getByTestId("artwork-1")).toBeInTheDocument();
    });
  });
});
