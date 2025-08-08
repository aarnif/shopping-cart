import type { Route } from "./+types/artworks";
import type { ArtworkOverview } from "../types";
import { allArtworks } from "../services/artworkService";
import StarRating from "../components/StarRating";
import useResponsiveWidth from "../hooks/useResponsiveWidth";

import { useNavigate } from "react-router";

export const loader = async () => {
  const q = "";
  const artworks = await allArtworks({
    searchTerm: q,
    limit: 30,
  });
  return { artworks, q };
};

const ArtCard = ({ artwork }: { artwork: ArtworkOverview }) => {
  const navigate = useNavigate();
  const { id, title, artist, image, startingPrice, averageRating } = artwork;

  const ArtWorkTitle = (
    <div className="w-full flex justify-between items-center">
      <h3 className="text-slate-900 dark:text-slate-50 xl:text-slate-50 text-base sm:text-xl font-bold font-roboto-condensed">
        {title}
      </h3>
      <h4 className="text-slate-800 dark:text-slate-200 xl:text-slate-200 text-sm sm:text-base italic">
        By {artist}
      </h4>
    </div>
  );

  const ArtWorkReviewsAndPrice = (
    <div className="flex justify-between items-center">
      <StarRating rating={averageRating} />
      <h4 className="text-slate-900 dark:text-slate-200 xl:text-slate-200 text-base sm:text-lg font-bold">
        {startingPrice} €
      </h4>
    </div>
  );

  const ArtWorkImage = (
    <img
      src={image}
      alt={`${title} by ${artist}`}
      className="h-full w-full object-cover"
    />
  );

  const mobileView = (
    <div
      data-testid={`art-item-${id}-mobile-view`}
      className="w-full flex xl:hidden flex-col gap-2"
    >
      {ArtWorkTitle}
      <button
        data-testid={`art-item-${id}-button`}
        className="w-full h-auto bg-slate-300 dark:bg-slate-600 cursor-pointer"
        onClick={() => void navigate(`/artworks/${id}`)}
      >
        {ArtWorkImage}
      </button>
      {ArtWorkReviewsAndPrice}
    </div>
  );

  const desktopView = (
    <div
      data-testid={`art-item-${id}-desktop-view`}
      className="relative w-full hidden xl:flex flex-col group"
    >
      {ArtWorkImage}
      <button
        data-testid={`art-item-${id}-button`}
        className="absolute inset-0 p-4 flex flex-col justify-between bg-black/50 cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out"
        onClick={() => void navigate(`/artworks/${id}`)}
      >
        {ArtWorkTitle}
        {ArtWorkReviewsAndPrice}
      </button>
    </div>
  );

  return (
    <div
      key={artwork.id}
      data-testid={`art-item-${artwork.id}`}
      className="relative"
    >
      {mobileView}
      {desktopView}
      <div className="absolute inset-0 pointer-events-none"></div>
    </div>
  );
};

const Artworks = ({ loaderData }: Route.ComponentProps) => {
  const { artworks } = loaderData;
  console.log("artworks length:", artworks.length);

  const width = useResponsiveWidth();

  // Number of columns based on the screen width, use tailwinds css md and xl as breakpoints
  const numberOfColumns = width >= 1280 ? 3 : width >= 768 ? 2 : 1;

  const createMasonryGridColumns = (
    artworks: ArtworkOverview[],
    numberOfCols: number
  ): ArtworkOverview[][] => {
    const columns: ArtworkOverview[][] = Array.from(
      { length: numberOfCols },
      () => []
    );
    const heightOfTheColumns: number[] = Array.from(
      { length: numberOfCols },
      () => 0
    );

    artworks.forEach((artwork) => {
      const shortestColumn = heightOfTheColumns.indexOf(
        Math.min(...heightOfTheColumns)
      );
      columns[shortestColumn].push(artwork);
      heightOfTheColumns[shortestColumn] += artwork.heightToWidthRatio;
    });

    return columns;
  };

  return (
    <div
      data-testid="artworks"
      className="py-24 md:py-28 xl:py-32 px-6 flex-grow text-slate-900 dark:text-slate-200 flex flex-col gap-8 items-center bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      {!artworks.length ? (
        <div className="w-full max-w-[1400px]">
          <h2 className="mt-8 text-xl text-center font-bold text-slate-600 dark:text-slate-300">
            No artworks found
          </h2>
        </div>
      ) : (
        <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {createMasonryGridColumns(artworks, numberOfColumns).map(
            (column, index) => (
              <div key={index} className="flex flex-col gap-4">
                {column.map((artwork) => (
                  <ArtCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Artworks;
