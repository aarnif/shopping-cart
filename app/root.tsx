import { getCart } from "./services/cartService";

import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router";
import { IoMdMenu } from "react-icons/io";
import {
  FaArrowLeft,
  FaPalette,
  FaShoppingCart,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { FaHouse, FaXTwitter } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import type { ShoppingCartItem } from "./types";
import type { Route } from "./+types/root";
import "./app.css";

export const loader = async () => {
  const cart = await getCart();
  return { cart: cart ?? [] };
};

export const links: Route.LinksFunction = () => [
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
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <title>Shopping Cart</title>
      </head>
      <body className="bg-slate-100 dark:bg-slate-900 font-roboto text-slate-800 dark:text-slate-200">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
};

const MenuTitle = () => (
  <Link to="/" data-testid="menu-header-link">
    <h1
      data-testid="menu-header"
      className="text-rose-700 text-center md:text-left text-xl md:text-2xl xl:text-3xl font-bold font-londrina-solid"
    >
      Artful Finds
    </h1>
  </Link>
);

const MobileHeader = ({
  setIsMobileMenuOpen,
}: {
  setIsMobileMenuOpen: (open: boolean) => void;
}) => {
  return (
    <div
      className="relative md:hidden w-full flex justify-center items-center bg-white dark:bg-slate-950"
      data-testid="mobile-header"
    >
      <button
        data-testid="show-mobile-menu-button"
        className="absolute left-0 flex justify-center items-center cursor-pointer transition-all duration-300 ease-in-out"
        onClick={() => setIsMobileMenuOpen(true)}
      >
        <IoMdMenu className="w-6 h-6 fill-current text-slate-900 dark:text-slate-50" />
      </button>

      <MenuTitle />
    </div>
  );
};

const ShoppingCartIcon = ({
  cart,
  numberOfItemsInCart,
  isMobile = false,
}: {
  cart: ShoppingCartItem[];
  numberOfItemsInCart: number;
  isMobile?: boolean;
}) => (
  <>
    <FaShoppingCart className="w-6 h-6 fill-current group-hover:animate-rotate-45-degrees" />
    {cart.length > 0 && (
      <p
        data-testid="mobile-shopping-cart-item-count"
        key={numberOfItemsInCart}
        className={`absolute ${
          isMobile ? "-bottom-1 -right-1" : "-bottom-2 -right-2"
        } w-4.5 h-4.5 flex justify-center items-center bg-green-700 text-white text-xs font-bold rounded-full ${
          numberOfItemsInCart === 1
            ? "animate-scale-in"
            : "animate-zoom-in-and-out"
        }`}
      >
        {numberOfItemsInCart}
      </p>
    )}
  </>
);

const DesktopHeader = ({
  cart,
  numberOfItemsInCart,
}: {
  cart: ShoppingCartItem[];
  numberOfItemsInCart: number;
}) => {
  const location = useLocation();
  return (
    <nav
      className="hidden w-full max-w-400 md:flex justify-between items-center"
      data-testid="desktop-header"
    >
      <MenuTitle />
      <ul data-testid="nav-items" className="flex gap-12">
        <li data-testid="nav-item">
          <NavLink
            to="/"
            id={location.pathname == "/" ? "nav-item" : ""}
            data-testid="home-link"
            className={({ isActive }) =>
              `cursor-pointer text-base text-slate-800 dark:text-slate-200 font-medium hover:underline hover:text-black  hover:dark:text-white ${
                isActive ? "text-black dark:text-white underline" : ""
              }`
            }
          >
            Home
          </NavLink>
        </li>
        <li data-testid="nav-item">
          <NavLink
            to="/artworks"
            id={location.pathname == "/" ? "nav-item" : ""}
            data-testid="artworks-link"
            className={({ isActive }) =>
              `cursor-pointer text-base text-slate-800 dark:text-slate-200 font-medium hover:underline hover:text-black  hover:dark:text-white ${
                isActive ? "text-black dark:text-white underline" : ""
              }`
            }
          >
            Artworks
          </NavLink>
        </li>
        <li data-testid="nav-item">
          <NavLink
            to="/cart"
            id={location.pathname == "/" ? "nav-item" : ""}
            data-testid="cart-link"
            className={({ isActive }) =>
              `relative group cursor-pointer text-slate-800 dark:text-slate-200 hover:text-black  hover:dark:text-white ${
                isActive ? "text-black dark:text-white" : ""
              }`
            }
          >
            <ShoppingCartIcon
              cart={cart}
              numberOfItemsInCart={numberOfItemsInCart}
            />
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

const MobileMenu = ({
  setIsMobileMenuOpen,
}: {
  setIsMobileMenuOpen: (open: boolean) => void;
}) => (
  <motion.nav
    data-testid="mobile-menu"
    className="z-10 fixed inset-0 p-8 flex flex-col gap-6 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    initial={{ x: "-100vw" }}
    animate={{ x: 0 }}
    exit={{ x: "-100vw" }}
    transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
  >
    <h1 className="text-2xl text-slate-900 dark:text-slate-200 font-bold">
      Menu
    </h1>
    <ul className="p-4 flex flex-col gap-6">
      <li className="flex items-end">
        <button
          data-testid="back-button"
          className="flex justify-center items-center gap-4 group cursor-pointer text-xl text-slate-900 dark:text-slate-200 font-bold transition-all duration-300 ease-in-out"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaArrowLeft className="w-6 h-6 text-slate-900 dark:text-slate-200 fill-current" />
          <p className="group-hover:underline group-active:underline">Back</p>
        </button>
      </li>

      <li className="flex items-end">
        <Link
          to="/"
          data-testid="home-link"
          className="flex justify-center items-center gap-4 group cursor-pointer text-xl text-slate-900 dark:text-slate-200 font-bold transition-all duration-300 ease-in-out"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaHouse className="w-6 h-6 text-slate-900 dark:text-slate-200 fill-current" />
          <p className="group-hover:underline group-active:underline">Home</p>
        </Link>
      </li>

      <li className="flex items-end">
        <Link
          to="/artworks"
          data-testid="artworks-link"
          className="flex justify-center items-center gap-4 group cursor-pointer text-xl text-slate-900 dark:text-slate-200 font-bold transition-all duration-300 ease-in-out"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaPalette className="w-6 h-6 text-slate-900 dark:text-slate-200 fill-current" />
          <p className="group-hover:underline group-active:underline">
            Artworks
          </p>
        </Link>
      </li>

      <li className="flex items-end">
        <Link
          to="/cart"
          data-testid="cart-link"
          className="flex justify-center items-center gap-4 group cursor-pointer text-xl text-slate-900 dark:text-slate-200 font-bold transition-all duration-300 ease-in-out"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <FaShoppingCart className="w-6 h-6 text-slate-900 dark:text-slate-200 fill-current" />
          <p className="group-hover:underline group-active:underline">Cart</p>
        </Link>
      </li>
    </ul>
  </motion.nav>
);

const FooterMenuItems = ({
  title,
  items,
}: {
  title: string;
  items: string[];
}) => (
  <ul className="flex flex-col gap-4 items-start" data-name={title}>
    <li className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
      {title}
    </li>

    {items.map((item) => (
      <li
        key={item}
        className="font-medium text-sm sm:text-base text-slate-800 dark:text-slate-300"
      >
        <button className="cursor-pointer hover:underline">{item}</button>
      </li>
    ))}
  </ul>
);

export const Footer = () => {
  const footerMenuGroups = [
    {
      title: "About",
      items: ["About Us", "Our Team", "Careers", "Press"],
    },
    {
      title: "Support",
      items: [
        "Help Center",
        "How Auctions Work",
        "Shipping & Delivery",
        "Contact Us",
      ],
    },
    {
      title: "Legal",
      items: [
        "Terms of Service",
        "Privacy Policy",
        "Cookie Policy",
        "Accessibility",
      ],
    },
  ];

  return (
    <footer
      data-testid="footer"
      className="px-4 py-16 sm:py-24 w-full flex flex-col gap-8 sm:flex-row justify-center bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      <div className="grow max-w-400 flex flex-col md:flex-row gap-8">
        <div className="grow flex flex-col gap-4">
          <div className="flex flex-col items-start gap-1">
            <h2 className="text-rose-700 text-xl md:text-2xl xl:text-3xl font-bold font-londrina-solid">
              Artful Finds
            </h2>
            <p className="font-oswald font-medium text-base sm:text-lg">
              Find the art that moves you
            </p>
          </div>
          <ul className="grow flex gap-6">
            <li data-testid="social-media-icon">
              <button
                className="flex justify-center items-center rounded-full cursor-pointer text-slate-900 dark:text-slate-100
              hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-300 ease-in-out"
              >
                <FaFacebook className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </button>
            </li>
            <li data-testid="social-media-icon">
              <button
                className="flex justify-center items-center rounded-full cursor-pointer text-slate-900 dark:text-slate-100
              hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-300 ease-in-out"
              >
                <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </button>
            </li>
            <li data-testid="social-media-icon">
              <button
                className="flex justify-center items-center rounded-full cursor-pointer text-slate-900 dark:text-slate-100
              hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-300 ease-in-out"
              >
                <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </button>
            </li>
            <li data-testid="social-media-icon">
              <button
                className="flex justify-center items-center rounded-full cursor-pointer text-slate-900 dark:text-slate-100
              hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-300 ease-in-out"
              >
                <FaXTwitter className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </button>
            </li>
          </ul>
          <p data-testid="footer-text" className="text-sm font-medium">
            © 2025 Artful Finds Inc.
          </p>
        </div>
        <div className="grow flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-8 mt-4">
          {footerMenuGroups.map((group) => (
            <FooterMenuItems
              key={group.title}
              title={group.title}
              items={group.items}
            />
          ))}
        </div>
      </div>
    </footer>
  );
};

const App = ({ loaderData }: Route.ComponentProps) => {
  const { cart } = loaderData;
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const numberOfItemsInCart = cart.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  return (
    <div className="w-full min-h-screen flex flex-col animate-fade-in">
      <header className="z-10 p-4 fixed w-full flex justify-center items-center bg-white dark:bg-slate-950 md:dark:bg-slate-950/0 md:bg-white/0 md:backdrop-blur-xs">
        <DesktopHeader cart={cart} numberOfItemsInCart={numberOfItemsInCart} />
        <MobileHeader setIsMobileMenuOpen={setIsMobileMenuOpen} />
      </header>
      <div id="top" className="flex-grow flex flex-col">
        <Outlet />
      </div>
      <Footer />
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu setIsMobileMenuOpen={setIsMobileMenuOpen} />
        )}
      </AnimatePresence>
      {location.pathname !== "/cart" && (
        <button
          data-testid="mobile-shopping-cart-button"
          className="fixed bottom-4 right-4 flex sm:hidden p-3 justify-center items-center text-white font-bold bg-rose-700 dark:bg-rose-600 rounded-full shadow-[0px_2px] shadow-rose-950 dark:shadow-rose-900 cursor-pointer hover:bg-rose-800 dark:hover:bg-rose-700 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out"
          onClick={() => void navigate("/cart")}
        >
          <ShoppingCartIcon
            cart={cart}
            numberOfItemsInCart={numberOfItemsInCart}
            isMobile={true}
          />
        </button>
      )}
    </div>
  );
};

export default App;

export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 data-testid="error-status">{message}</h1>
      <p data-testid="error-details">{details}</p>
      {stack && (
        <pre data-testid="error-stack" className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
};
