import type { Route } from "./+types/home";
import type { FeaturedArtwork } from "../types";
import { featuredArtworks } from "../services/artworkService";
import { useRef, useLayoutEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const HeroContent = ({ featuredArt }: { featuredArt: FeaturedArtwork[] }) => {
  const carouselRef = useRef<HTMLUListElement>(null);
  const middleItemRef = useRef<HTMLLIElement>(null);

  useLayoutEffect(() => {
    middleItemRef.current?.scrollIntoView({
      behavior: "auto",
    });
  }, []);

  return (
    <div data-testid="hero-content" id="hero-content" className="flex flex-col">
      <div className="flex flex-col items-center gap-4">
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
      <div className="w-screen max-w-300 px-4">
        <ul
          ref={carouselRef}
          className="featured-artworks flex overflow-x-scroll snap-x py-8"
        >
          {featuredArt.map(({ id, title }, index) => (
            <motion.li
              whileInView={{
                scale: 1.2,
                transition: { duration: 0.5, type: "tween" },
                zIndex: 1,
              }}
              ref={
                index === Math.floor(featuredArt.length / 2)
                  ? middleItemRef
                  : null
              }
              key={id}
              data-accname={`Item ${id}`}
              className="featured-artwork first:ml-[12.5%] last:mr-[12.5%] md:first:ml-[25%] md:last:mr-[25%] flex grow-0 shrink-0 basis-3/4 md:basis-1/2 snap-center bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              viewport={{
                root: carouselRef,
                amount: 0.6,
                margin: "0px -20% 0px -20%",
              }}
            >
              <Link to={`/artworks/${id}`} className="w-full h-full p-5">
                <h3>{title}</h3>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  return (
    <div
      data-testid="home"
      className="flex items-center flex-col pt-24 md:pt-32 lg:pt-48 px-4"
    >
      <HeroContent featuredArt={featuredArt} />
    </div>
  );
};

export default Home;
