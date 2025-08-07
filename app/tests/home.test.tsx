import { describe, test, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import Home from "../routes/home";

const createHomeStub = () =>
  createRoutesStub([
    {
      path: "/home",
      Component: Home,
      HydrateFallback: () => <div>Loading...</div>,
    },
  ]);

describe("<Home />", () => {
  test("renders route", async () => {
    const Stub = createHomeStub();

    render(<Stub initialEntries={["/home"]} />);

    await waitFor(() => {
      expect(screen.getByTestId("home")).toBeInTheDocument();
    });
  });
});
