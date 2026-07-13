import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import type { ShoppingCartItem } from "../types";
import App, { links, loader, Layout, Footer, ErrorBoundary } from "../root";
import { shoppingCartMockData } from "./mockData";

vi.mock("../services/cartService", () => ({
  getCart: vi.fn(),
}));

Object.defineProperty(window, "scrollTo", {
  value: vi.fn(),
  writable: true,
});

const mockNumberOfItemsInCart: number = shoppingCartMockData.reduce(
  (acc, item) => acc + item.quantity,
  0,
);

const createLayoutStub = (children: React.ReactNode) =>
  createRoutesStub([
    {
      path: "/",
      Component: () => <Layout>{children}</Layout>,
    },
  ]);

const createAppStub = (shoppingCartMockData: ShoppingCartItem[]) =>
  createRoutesStub([
    {
      path: "/",
      Component: App,
      HydrateFallback: () => <div>Loading...</div>,
      loader: () => ({
        cart: shoppingCartMockData,
        networkStatus: 7,
        loading: false,
      }),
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
            href: "https://fonts.googleapis.com/css2?family=Londrina+Solid:wght@100;300;400;900&display=swap&family=Oswald:wght@200..700&display=swap&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
          },
        ]);
      });
    });
  });

  describe("loader", () => {
    test("returns empty array when shopping cart is null", async () => {
      const { getCart } = await import("../services/cartService");
      vi.mocked(getCart).mockResolvedValue(null);
      const result = await loader();
      await waitFor(() => {
        expect(getCart).toHaveBeenCalledWith();
        expect(result).toEqual({ cart: [] });
      });
    });

    test("returns shopping cart with items", async () => {
      const { getCart } = await import("../services/cartService");
      vi.mocked(getCart).mockResolvedValue(shoppingCartMockData);
      const result = await loader();
      await waitFor(() => {
        expect(getCart).toHaveBeenCalledWith();
        expect(result).toEqual({ cart: shoppingCartMockData });
      });
    });
  });

  describe("<Layout />", () => {
    test("renders layout with children", async () => {
      const Stub = createLayoutStub(
        <div data-testid="test-child">Test Content</div>,
      );
      render(<Stub initialEntries={["/"]} />);
      await waitFor(() => {
        expect(screen.getByTestId("test-child")).toHaveTextContent(
          "Test Content",
        );
      });
    });
  });

  describe("<App />", () => {
    test("renders header with desktop and mobile nav", async () => {
      const Stub = createAppStub(shoppingCartMockData);
      render(<Stub initialEntries={["/"]} />);
      await waitFor(() => {
        expect(screen.getByTestId("home")).toBeInTheDocument();
        expect(screen.getByTestId("desktop-header")).toBeInTheDocument();
        expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
      });
    });

    describe("Desktop view", () => {
      test("underlines active link in desktop nav", async () => {
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("desktop-header")).toBeInTheDocument();
          const homeLink = screen.getByTestId("home-link");
          expect(homeLink).toHaveClass("underline");
        });
      });

      test("navigates to artworks route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
        await user.click(screen.getByTestId("artworks-link"));
        await waitFor(() => {
          expect(screen.getByTestId("artworks")).toBeInTheDocument();
        });
      });

      test("navigates to cart route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
        await user.click(screen.getByTestId("cart-link"));
        await waitFor(() => {
          expect(screen.getByTestId("cart")).toBeInTheDocument();
        });
      });

      test("navigates to home route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/artworks"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("artworks")).toBeInTheDocument();
        });
        await user.click(screen.getByTestId("home-link"));
        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
      });

      test("navigates to home route, when clicking menu header", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/artworks"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("artworks")).toBeInTheDocument();
        });
        const desktopNav = screen.getByTestId("desktop-header");
        await waitFor(() => {
          expect(desktopNav).toBeInTheDocument();
        });
        await user.click(within(desktopNav).getByTestId("menu-header-link"));
        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
      });
    });

    describe("Mobile view", () => {
      test("displays shopping cart button with correct count", async () => {
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
          const cartButton = screen.getByTestId("mobile-shopping-cart-button");
          expect(cartButton).toBeInTheDocument();
          const itemCount = within(cartButton).getByTestId(
            "mobile-shopping-cart-item-count",
          );
          expect(itemCount).toHaveTextContent(
            mockNumberOfItemsInCart.toString(),
          );
          expect(itemCount).not.toHaveClass("animate-scale-in");
          expect(itemCount).toHaveClass("animate-zoom-in-and-out");
        });
      });

      test("shopping cart button navigates to cart route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(screen.getByTestId("mobile-shopping-cart-button"));
        await waitFor(() => {
          expect(screen.getByTestId("cart")).toBeInTheDocument();
        });
      });

      test("shown mobile nav items menu when clicking menu button", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "show-mobile-menu-button",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
        });
      });

      test("closes mobile menu when clicking back button", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "show-mobile-menu-button",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
        });
        await user.click(screen.getByTestId("back-button"));
        await waitFor(() => {
          expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
        });
      });

      test("navigates to home route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "show-mobile-menu-button",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-menu")).getByTestId("home-link"),
        );
        await waitFor(() => {
          expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
      });

      test("navigates to artworks route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "show-mobile-menu-button",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-menu")).getByTestId(
            "artworks-link",
          ),
        );
        await waitFor(() => {
          expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
          expect(screen.getByTestId("artworks")).toBeInTheDocument();
        });
      });

      test("navigates to cart route", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "show-mobile-menu-button",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-menu")).getByTestId("cart-link"),
        );
        await waitFor(() => {
          expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
          expect(screen.getByTestId("cart")).toBeInTheDocument();
        });
      });

      test("navigates to home route, when clicking menu header", async () => {
        const user = userEvent.setup();
        const Stub = createAppStub(shoppingCartMockData);
        render(<Stub initialEntries={["/artworks"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("artworks")).toBeInTheDocument();
        });
        await user.click(
          within(screen.getByTestId("mobile-header")).getByTestId(
            "menu-header-link",
          ),
        );
        await waitFor(() => {
          expect(screen.getByTestId("home")).toBeInTheDocument();
        });
      });

      test("shopping cart button uses different animation when item count is one", async () => {
        const Stub = createAppStub([shoppingCartMockData[0]]);
        render(<Stub initialEntries={["/"]} />);
        await waitFor(() => {
          expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
          const cartButton = screen.getByTestId("mobile-shopping-cart-button");
          expect(cartButton).toBeInTheDocument();
          const itemCount = within(cartButton).getByTestId(
            "mobile-shopping-cart-item-count",
          );
          expect(itemCount).toHaveTextContent("1");
          expect(itemCount).toHaveClass("animate-scale-in");
          expect(itemCount).not.toHaveClass("animate-zoom-in-and-out");
        });
      });
    });
  });

  describe("<Footer />", () => {
    test("renders component", async () => {
      render(<Footer />);
      await waitFor(() => {
        expect(screen.getByTestId("footer")).toBeInTheDocument();
        expect(screen.getAllByTestId("social-media-icon")).toHaveLength(4);
        expect(
          screen.getByText("Find the art that moves you"),
        ).toBeInTheDocument();
        expect(screen.getByTestId("footer-text")).toHaveTextContent(
          "© 2025 Artful Finds Inc.",
        );
        expect(screen.getByText("About")).toBeInTheDocument();
        expect(screen.getByText("About Us")).toBeInTheDocument();
        expect(screen.getByText("Our Team")).toBeInTheDocument();
        expect(screen.getByText("Careers")).toBeInTheDocument();
        expect(screen.getByText("Press")).toBeInTheDocument();

        expect(screen.getByText("Support")).toBeInTheDocument();
        expect(screen.getByText("Help Center")).toBeInTheDocument();
        expect(screen.getByText("How Auctions Work")).toBeInTheDocument();
        expect(screen.getByText("Shipping & Delivery")).toBeInTheDocument();
        expect(screen.getByText("Contact Us")).toBeInTheDocument();

        expect(screen.getByText("Legal")).toBeInTheDocument();
        expect(screen.getByText("Terms of Service")).toBeInTheDocument();
        expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
        expect(screen.getByText("Cookie Policy")).toBeInTheDocument();
        expect(screen.getByText("Accessibility")).toBeInTheDocument();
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
          "An unexpected error occurred.",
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
          "The requested page could not be found.",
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
          "Internal Server Error",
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
          "An unexpected error occurred.",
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
          "Test error message",
        );
        expect(errorStack).toBeInTheDocument();
        expect(errorStack).toHaveTextContent(
          "Error: Test error message at someFunction (file.js:1:1)",
        );
      });
    });
  });
});
