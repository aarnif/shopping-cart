import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import App, { links, Layout, ErrorBoundary } from "../root";

Object.defineProperty(window, "scrollTo", {
  value: vi.fn(),
  writable: true,
});

const createLayoutStub = (children: React.ReactNode) =>
  createRoutesStub([
    {
      path: "/",
      Component: () => <Layout>{children}</Layout>,
    },
  ]);

const createAppStub = () =>
  createRoutesStub([
    {
      path: "/",
      Component: App,
      HydrateFallback: () => <div>Loading...</div>,
      children: [
        {
          index: true,
          Component: () => <div data-testid="home">Home</div>,
        },
        {
          path: "/artworks",
          Component: () => <div data-testid="artworks">Artworks</div>,
        },
        {
          path: "/cart",
          Component: () => <div data-testid="cart">Cart</div>,
        },
      ],
    },
  ]);

describe("Root", () => {
  describe("links export", () => {
    test("returns correct link objects", async () => {
      await waitFor(() => {
        const result = links();
        expect(result).toEqual([
          { rel: "preconnect", href: "https://fonts.googleapis.com" },
          {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossOrigin: "anonymous",
          },
          {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
          },
        ]);
      });
    });
  });

  describe("<Layout />", () => {
    test("renders layout with children", async () => {
      const Stub = createLayoutStub(
        <div data-testid="test-child">Test Content</div>
      );
      render(<Stub initialEntries={["/"]} />);
      await waitFor(() => {
        expect(screen.getByTestId("test-child")).toHaveTextContent(
          "Test Content"
        );
      });
    });
  });

  describe("<App />", () => {
    test("renders header with desktop and mobile nav", async () => {
      const Stub = createAppStub();
      render(<Stub initialEntries={["/"]} />);
      await waitFor(() => {
        expect(screen.getByTestId("home")).toBeInTheDocument();
      });
    });
  });

  describe("<ErrorBoundary />", () => {
    test("renders generic error for unknown error type", async () => {
      const mockError = {
        status: null,
        statusText: "",
        data: null,
      };
      render(<ErrorBoundary error={mockError} params={{}} />);
      await waitFor(() => {
        expect(screen.getByTestId("error-status")).toHaveTextContent("Oops!");
        expect(screen.getByTestId("error-details")).toHaveTextContent(
          "An unexpected error occurred."
        );
      });
    });

    test("renders 404 route error", async () => {
      const mockError = {
        status: 404,
        statusText: "Not Found",
        data: "Not Found",
        internal: false,
      };
      render(<ErrorBoundary error={mockError} params={{}} />);
      await waitFor(() => {
        expect(screen.getByTestId("error-status")).toHaveTextContent("404");
        expect(screen.getByTestId("error-details")).toHaveTextContent(
          "The requested page could not be found."
        );
      });
    });

    test("renders other route error than 404", async () => {
      const mockError = {
        status: 500,
        statusText: "Internal Server Error",
        data: "Internal Server Error",
        internal: false,
      };
      render(<ErrorBoundary error={mockError} params={{}} />);
      await waitFor(() => {
        expect(screen.getByTestId("error-status")).toHaveTextContent("Error");
        expect(screen.getByTestId("error-details")).toHaveTextContent(
          "Internal Server Error"
        );
      });
    });

    test("renders route error with empty status text", async () => {
      const mockError = {
        status: 500,
        statusText: "",
        data: "Server Error",
        internal: false,
      };
      render(<ErrorBoundary error={mockError} params={{}} />);
      await waitFor(() => {
        expect(screen.getByTestId("error-status")).toHaveTextContent("Error");
        expect(screen.getByTestId("error-details")).toHaveTextContent(
          "An unexpected error occurred."
        );
      });
    });

    test("renders error details for regular Error in development", async () => {
      Object.defineProperty(import.meta, "env", {
        value: { DEV: true },
        writable: true,
        configurable: true,
      });
      const mockError = new Error("Test error message");
      mockError.stack =
        "Error: Test error message at someFunction (file.js:1:1)";
      render(<ErrorBoundary error={mockError} params={{}} />);
      await waitFor(() => {
        const errorStack = screen.getByTestId("error-stack");
        expect(screen.getByTestId("error-status")).toHaveTextContent("Oops!");
        expect(screen.getByTestId("error-details")).toHaveTextContent(
          "Test error message"
        );
        expect(errorStack).toBeInTheDocument();
        expect(errorStack).toHaveTextContent(
          "Error: Test error message at someFunction (file.js:1:1)"
        );
      });
    });
  });
});
