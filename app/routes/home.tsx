import type { Route } from "./+types/home";
import { featuredArtworks } from "../services/artworkService";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  console.log("Featured Artworks length:", featuredArt.length);
  return (
    <div
      data-testid="home"
      className="py-24 flex-grow flex justify-center items-center"
    >
      Home
    </div>
  );
};

export default Home;
