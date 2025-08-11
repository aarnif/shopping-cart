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
  const { id, title, artist, image, description } = artwork;
  return (
    <div
      data-testid={`artwork-${id}`}
      className="py-24 md:py-28 xl:py-32 px-4 md:px-6 xl:px-8 w-full flex-grow flex flex-col items-center justify-start bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="w-full max-w-[1400px] flex flex-col justify-center items-center md:flex-row gap-4 md:gap-8 xl:gap-16 animate-fade-from-down">
        <button
          data-testid="fullscreen-view-button"
          className="flex justify-center cursor-pointer"
          onClick={() => console.log("Fullscreen view clicked")}
        >
          <img
            src={image.uri}
            alt={`${title} by ${artist}`}
            className="max-w-full max-h-[1000px] object-contain shadow-xl"
          />
        </button>

        <div className="w-full flex flex-col gap-4 md:max-w-[450px]">
          <div>
            <h2
              data-testid="art-work-title"
              className="text-slate-900 dark:text-slate-100 text-lg md:text-xl font-bold text-center font-roboto-condensed"
            >
              {title}
            </h2>
            <h3 className="text-slate-700 dark:text-slate-300 text-base italic text-center">
              By {artist}
            </h3>
          </div>

          <p
            data-testid="art-work-description"
            className="text-slate-700 dark:text-slate-300 text-base"
            dangerouslySetInnerHTML={{
              __html: description || "No description available.",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Artwork;
