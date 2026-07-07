import type { Route } from "./+types/home";
import { featuredArtworks } from "../services/artworkService";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  return <div data-testid="home" className="flex items-center flex-col"></div>;
};

export default Home;
