import type { Route } from "./+types/artworks";
import { allArtworks } from "../services/artworkService";

export const loader = async () => {
  const q = "";
  const artworks = await allArtworks({
    searchTerm: q,
    limit: 30,
  });
  return { artworks, q };
};

const Artworks = ({ loaderData }: Route.ComponentProps) => {
  const { artworks } = loaderData;
  console.log("artworks length:", artworks.length);
  return (
    <div
      data-testid="artworks"
      className="py-24 flex-grow flex justify-center items-center"
    >
      Artworks
    </div>
  );
};

export default Artworks;
