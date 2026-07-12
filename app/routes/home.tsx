import type { Route } from "./+types/home";
import type { FeaturedArtwork } from "../types";
import { featuredArtworks } from "../services/artworkService";
import { toPlainText } from "../helpers";
import { useRef, useLayoutEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { MdImageSearch, MdAttachMoney, MdLocalShipping } from "react-icons/md";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const HeroContent = ({ carouselArt }: { carouselArt: FeaturedArtwork[] }) => {
  const carouselRef = useRef<HTMLUListElement>(null);
  const middleItemRef = useRef<HTMLLIElement>(null);

  useLayoutEffect(() => {
    middleItemRef.current?.scrollIntoView({
      behavior: "auto",
    });
    carouselRef.current?.classList.add("scroll-smooth");
  }, []);

  return (
    <div
      data-testid="hero-content"
      id="hero-content"
      className="flex flex-col pb-48"
    >
      <div className="flex flex-col items-center gap-2 sm:gap-4">
        <h1 className="text-slate-900 dark:text-white text-center text-xl md:text-2xl xl:text-3xl font-bold font-oswald">
          Find art that moves you.
        </h1>
        <h2 className="text-slate-900 dark:text-white text-center text-md md:text-lg xl:text-xl font-bold font-roboto">
          We are <span className="italic font-medium">cultivators</span>,{" "}
          <span className="italic font-medium">curators</span>, and{" "}
          <span className="italic font-medium">connoisseurs</span> of artistic
          expression.
        </h2>
      </div>
      <div className="w-screen max-w-300 px-4 mt-2">
        <ul
          ref={carouselRef}
          className="featured-artworks h-[60vh] sm:h-120 flex overflow-x-scroll overflow-y-clip snap-x py-8 sm:py-10"
        >
          {carouselArt.map(
            ({ id, title, image, artist, description }, index) => (
              <motion.li
                whileInView={{
                  scale: 1.2,
                  transition: { duration: 0.5, type: "tween" },
                  zIndex: 1,
                }}
                ref={
                  index === Math.floor(carouselArt.length / 2)
                    ? middleItemRef
                    : null
                }
                key={id}
                data-accname={`Item ${id}`}
                style={{ backgroundImage: `url(${image.uri})` }}
                className="featured-artwork first:ml-[12.5%] last:mr-[12.5%] md:first:ml-[25%] md:last:mr-[25%] 
                flex grow-0 shrink-0 basis-3/4 md:basis-1/2 snap-center bg-slate-200 dark:bg-slate-800 bg-cover bg-center"
                viewport={{
                  root: carouselRef,
                  amount: 0.6,
                  margin: "0px -20% 0px -20%",
                }}
              >
                <Link
                  data-testid={`artwork-${id}`}
                  to={`/artworks/${id}`}
                  className="relative w-full h-full flex flex-col justify-end"
                >
                  <motion.div className="absolute m-1 p-2 max-w-70 bg-slate-950/85">
                    <h3 className="text-white text-sm sm:text-base font-bold font-oswald">
                      {title}
                    </h3>
                    <h4 className="text-slate-200 text-xs sm:text-sm italic mb-2">
                      By {artist}
                    </h4>
                    {description ? (
                      <p className="font-roboto text-xs text-slate-300">
                        {toPlainText(description).slice(0, 140)}...
                      </p>
                    ) : (
                      <p className="font-roboto text-xs">
                        No description available.
                      </p>
                    )}
                    <p className="text-slate-200 text-xs font-semibold mt-1 hover:underline">
                      More Details
                    </p>
                  </motion.div>
                </Link>
              </motion.li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
};

const FeatureHighlights = () => {
  const points = [
    {
      icon: <MdImageSearch />,
      label: "Finding Art",
      text: "Discover unique artworks from emerging and established artists.",
    },
    {
      icon: <MdAttachMoney />,
      label: "Bidding",
      text: "Place your bids and let our team handle the auction process on your behalf.",
    },
    {
      icon: <MdLocalShipping />,
      label: "Shipping",
      text: "Secure and reliable delivery straight to your doorstep.",
    },
  ];

  return (
    <div className="w-full flex justify-center items-center bg-slate-200 dark:bg-slate-800 py-24 md:py-48 px-4">
      <div className="max-w-300 flex flex-col md:flex-row justify-around gap-16">
        {points.map((point) => (
          <div key={point.label} className="w-full flex flex-col items-center">
            <div className="text-4xl bg-slate-50 dark:bg-slate-900 rounded-full p-4 mb-8">
              {point.icon}
            </div>
            <h3 className="text-lg font-bold font-oswald mb-1">
              {point.label}
            </h3>
            <p className="text-center text-sm">{point.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ArtworkTabs = ({
  inAuction,
  featured,
  newArtists,
  editorsPicks,
}: {
  inAuction: FeaturedArtwork[];
  featured: FeaturedArtwork[];
  newArtists: FeaturedArtwork[];
  editorsPicks: FeaturedArtwork[];
}) => {
  const ARTWORK_TAB_LABELS = [
    "In Auction",
    "Featured",
    "New Artists",
    "Editors Picks",
  ] as const;

  type TabLabel = (typeof ARTWORK_TAB_LABELS)[number];

  const [activeTab, setActiveTab] = useState<TabLabel>("In Auction");

  const artworks = (() => {
    switch (activeTab) {
      case "In Auction":
        return inAuction;
      case "Featured":
        return featured;
      case "New Artists":
        return newArtists;
      case "Editors Picks":
        return editorsPicks;
      default:
        return [];
    }
  })();

  return (
    <div className="w-screen max-w-350 flex flex-col py-12 sm:py-24 px-4">
      <ul className="grow pb-2 flex justify-between sm:justify-start items-center gap-4 sm:gap-8 font-oswald font-medium text-base sm:text-lg md:text-xl border-b-2 border-slate-300 dark:border-slate-600">
        {ARTWORK_TAB_LABELS.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab as TabLabel)}
                className={`group relative cursor-pointer ${
                  isActive
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-300 ease-in-out"
                }`}
              >
                {tab}
                <div
                  className={`absolute -bottom-2.5 w-full h-0.5 ${
                    isActive
                      ? "bg-slate-900 dark:bg-white"
                      : "dark:bg-slate-600 group-hover:bg-slate-700 group-hover:dark:bg-slate-200 transition-all duration-300 ease-in-out"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="artworks pt-4 w-full overflow-x-scroll">
        <ul className="w-max flex gap-4">
          {artworks.map(({ id, title, image, artist, startingPrice }) => (
            <li key={id} data-testid={`artwork-${id}`} className="grow">
              <Link to={`/artworks/${id}`}>
                <img
                  src={image.uri}
                  alt={title ?? "Artwork image"}
                  className="w-full h-60 sm:h-80 md:h-100"
                />
              </Link>
              <div className="mt-1 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-oswald font-bold">{title}</h3>
                  <h4 className="text-sm italic mb-1">By {artist}</h4>
                  <h5 className="font-oswald font-medium">{startingPrice} €</h5>
                </div>
                <Link
                  to={`/artworks/${id}`}
                  className="bg-rose-700 px-4 py-1.5 text-white font-medium text-sm rounded-full shadow-[0px_2px] shadow-rose-950 hover:bg-rose-800 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out"
                >
                  Bid Here
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  const { carousel, inAuction, featured, newArtists, editorsPicks } =
    featuredArt;
  return (
    <div
      data-testid="home"
      className="flex items-center flex-col pt-24 md:pt-32 lg:pt-48"
    >
      <HeroContent carouselArt={carousel} />
      <FeatureHighlights />
      <ArtworkTabs
        inAuction={inAuction}
        featured={featured}
        newArtists={newArtists}
        editorsPicks={editorsPicks}
      />
    </div>
  );
};

export default Home;
