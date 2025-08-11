import type { Route } from "./+types/artwork";
import { findArtworkById } from "../services/artworkService";

export const loader = async ({ params }: Route.LoaderArgs) => {
  const artwork = await findArtworkById(Number(params.id));
  if (!artwork) {
    // Done same as in the React Router address book tutorial:
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response("Not Found", { status: 404 });
  }
  return { artwork };
};

const Artwork = ({ loaderData }: Route.ComponentProps) => {
  const { artwork } = loaderData;
  return (
    <div
      data-testid={`artwork-${artwork.id}`}
      className="py-24 flex-grow flex justify-center items-center"
    >
      Artwork with ID: {artwork.id}
    </div>
  );
};

export default Artwork;
