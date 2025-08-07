import { useNavigate } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";

import type { Route } from "./+types/home";
import { featuredArtworks } from "../services/artworkService";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const HeroContent = () => {
  const navigate = useNavigate();
  return (
    <div
      data-testid="hero-content"
      id="hero-content"
      className="flex justify-center items-center flex-col"
    >
      <div className="xl:animate-hop-in flex flex-col items-center xl:opacity-0">
        <h1 className="text-white dark:text-white text-center text-xl md:text-2xl xl:text-3xl font-bold font-roboto-condensed">
          We are <span className="italic font-medium">cultivators</span>,{" "}
          <span className="italic font-medium">curators</span>, and{" "}
          <span className="italic font-medium">connoisseurs</span> of
        </h1>
        <h1 className="text-white dark:text-white text-center text-xl md:text-2xl xl:text-3xl font-bold font-roboto-condensed">
          artistic expression.
        </h1>
        <button
          data-testid="hero-buy-button"
          className="flex gap-2 mt-4 px-4 py-2 justify-center items-center text-base md:text-lg xl:text-xl text-white font-bold 
          bg-rose-700 border-2 border-rose-700 rounded-lg cursor-pointer hover:bg-rose-800
          hover:border-rose-800 active:border-rose-900 active:inset-shadow-sm transition-all duration-300 ease-in-out"
          onClick={() => void navigate("/artworks")}
        >
          Buy Here
          <FaArrowRightLong className="w-5 h-5 text-white dark:text-white fill-current" />
        </button>
      </div>
    </div>
  );
};

const MobileAndTabletContent = () => {
  return (
    <div
      data-testid="mobile-content"
      className="block xl:hidden bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[100vh] before:bg-[url(hero.webp)] before:bg-cover before:bg-center before:bg-no-repeat before:border-b-4 before:border-solid before:border-rose-700"
    >
      <div className="mt-20 md:mt-32 relative w-full px-8 md:px-12 py-8 flex flex-col">
        <HeroContent />
      </div>
    </div>
  );
};

const DesktopContent = () => {
  return (
    <div
      data-testid="desktop-content"
      className="w-full hidden xl:flex flex-col items-center bg-black"
    >
      <div
        id="hero-background"
        className="w-full h-screen flex justify-center items-center bg-fixed bg-[url(hero.webp)] bg-cover bg-center bg-no-repeat"
      >
        <HeroContent />
      </div>
    </div>
  );
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  console.log("Featured Artworks length:", featuredArt.length);
  return (
    <div data-testid="home">
      <MobileAndTabletContent />
      <DesktopContent />
    </div>
  );
};

export default Home;
