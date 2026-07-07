import type { Route } from "./+types/home";
import { featuredArtworks } from "../services/artworkService";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const HeroContent = () => (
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
  </div>
);

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  return (
    <div data-testid="home" className="flex items-center flex-col pt-48 px-4">
      <HeroContent />
    </div>
  );
};

export default Home;
