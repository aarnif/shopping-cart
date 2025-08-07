import { useNavigate } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";

import type { Route } from "./+types/home";
import type { ArtworkOverview } from "../types";
import { featuredArtworks } from "../services/artworkService";
import StarRating from "../components/StarRating.js";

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

const ArtCard = ({ artwork }: { artwork: ArtworkOverview }) => {
  const navigate = useNavigate();
  const {
    id,
    title,
    artist,
    image,
    description,
    averageRating,
    startingPrice,
    reviewsCount,
  } = artwork;

  return (
    <div
      id="art-card"
      className="w-full max-w-[1200px] flex flex-col md:flex-row bg-white dark:bg-slate-700 shadow-lg rounded-lg overflow-hidden"
    >
      <div className="md:shrink-0">
        <img
          src={image}
          alt={`${title} by ${artist}`}
          className="h-60 w-full object-cover md:h-full md:w-96 lg:w-132"
        />
      </div>
      <div className="flex-grow flex flex-col gap-4">
        <div className="p-4">
          <h3 className="text-slate-900 dark:text-white text-lg md:text-xl font-bold font-roboto-condensed">
            {title}
          </h3>
          <h4 className="text-slate-800 dark:text-gray-300 text-sm md:text-base italic">
            By {artist}
          </h4>
        </div>
        {description ? (
          <div
            className="px-4 flex-grow text-slate-700 dark:text-gray-200 text-sm md:text-base"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        ) : (
          <p className="px-4 flex-grow text-slate-500 dark:text-gray-400 text-sm md:text-base italic">
            No description available
          </p>
        )}
        <div className="w-full p-2 md:p-4 bg-slate-50 dark:bg-slate-600 flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <h4 className="text-slate-900 dark:text-white text-base md:text-lg font-bold">
              {startingPrice} €
            </h4>
            <div className="flex gap-2 items-center">
              <StarRating rating={averageRating} />
              <p className="text-slate-700 dark:text-gray-200 text-xs md:text-base font-medium">
                {reviewsCount} Reviews
              </p>
            </div>
          </div>

          <button
            data-testid={`artwork-${id}-buy-button`}
            className="flex p-2 lg:px-8 sm:py-4 justify-center items-center text-sm md:text-base xl:text-lg text-slate-900 dark:text-white font-bold bg-slate-200 dark:bg-slate-500 border-2 border-slate-200 dark:border-slate-500 
              rounded-lg cursor-pointer hover:bg-slate-300 hover:border-slate-300 active:border-slate-400 dark:hover:bg-slate-500 dark:hover:border-slate-500 dark:active:border-slate-500 active:inset-shadow-sm transition-all duration-300 ease-in-out"
            onClick={() => void navigate(`/artworks/${id}`)}
          >
            Buy Here
          </button>
        </div>
      </div>
    </div>
  );
};

const ArtFeed = ({ featuredArt }: { featuredArt: ArtworkOverview[] }) => {
  return (
    <div className="my-12 md:my-16">
      <h2
        data-testid="art-feed-header"
        id="art-feed-header"
        className="mb-2 md:mb-4 text-white xl:text-slate-900 xl:dark:text-slate-200 text-center font-roboto-condensed text-lg md:text-xl xl:text-2xl font-semibold"
      >
        This Month&apos;s Featured Artworks
      </h2>
      <div className="w-full flex flex-col items-center gap-8 md:gap-16 lg:gap-32">
        {featuredArt.map((artwork: ArtworkOverview) => (
          <ArtCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
};

const MobileAndTabletContent = ({
  featuredArt,
}: {
  featuredArt: ArtworkOverview[];
}) => {
  return (
    <div
      data-testid="mobile-content"
      className="block xl:hidden bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[100vh] before:bg-[url(hero.webp)] before:bg-cover before:bg-center before:bg-no-repeat before:border-b-4 before:border-solid before:border-rose-700"
    >
      <div className="mt-20 md:mt-32 relative w-full px-8 md:px-12 py-8 flex flex-col">
        <HeroContent />
        <ArtFeed featuredArt={featuredArt} />
      </div>
    </div>
  );
};

const DesktopContent = ({
  featuredArt,
}: {
  featuredArt: ArtworkOverview[];
}) => {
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
      <div className="relative w-full flex justify-center items-center border-t-4 border-rose-700 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800">
        <ArtFeed featuredArt={featuredArt} />
      </div>
    </div>
  );
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  console.log("Featured Artworks length:", featuredArt.length);
  return (
    <div data-testid="home">
      <MobileAndTabletContent featuredArt={featuredArt} />
      <DesktopContent featuredArt={featuredArt} />
    </div>
  );
};

export default Home;
