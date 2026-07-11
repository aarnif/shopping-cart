import type { Route } from "./+types/home";
import type { FeaturedArtwork } from "../types";
import { featuredArtworks } from "../services/artworkService";
import { toPlainText } from "../helpers";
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
    carouselRef.current?.classList.add("scroll-smooth");
  }, []);

  return (
    <div data-testid="hero-content" id="hero-content" className="flex flex-col">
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
          {featuredArt.map(
            ({ id, title, image, artist, description }, index) => (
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
