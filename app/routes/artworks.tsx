import type { Route } from "./+types/artworks";
import type {
  ArtworksConnection,
  ArtworkEdge,
  ArtworkOverview,
} from "../types";
import { Sort } from "../types";
import { allArtworks } from "../services/artworkService";
import StarRating from "../components/StarRating";
import Loading from "../components/Loading";
import useResponsiveWidth from "../hooks/useResponsiveWidth";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import useScrollPosition from "../hooks/useScrollPosition";

import { AnimatePresence, motion } from "framer-motion";
import { Form, useNavigation, useSubmit, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { IoSearch, IoCloseSharp, IoChevronDown } from "react-icons/io5";
import { HiArrowPath } from "react-icons/hi2";
import { FaArrowUp } from "react-icons/fa6";

const ARTWORKS_PAGE_SIZE = 30;

export const loader = async ({ request }: Route.LoaderArgs) => {
  const url = new URL(request.url);
  const q = url.searchParams.get("q");
  const sort = (url.searchParams.get("sort") as Sort) || Sort.Relevance;
  const artworksConnection = await allArtworks({
    searchTerm: q ?? "",
    sort: sort,
    page: 0,
    limit: ARTWORKS_PAGE_SIZE,
  });
  return { artworksConnection, q };
};

export const SearchForm = ({ q }: { q: string | null }) => {
  const navigation = useNavigation();
  const submit = useSubmit();
  const searching =
    navigation.location &&
    new URLSearchParams(navigation.location.search).has("q");
  const [query, setQuery] = useState(q ?? "");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const isFirstSearch = q === null;
    void submit(event.currentTarget, {
      replace: !isFirstSearch,
    });
  };

  const title = (
    <h2
      data-testid="art-page-header"
      className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 font-oswald"
    >
      Artworks
    </h2>
  );

  const searchField = (
    <div className="relative flex-grow">
      <input
        data-testid="search-input"
        aria-label="Search contacts"
        className="w-full rounded-full pl-8 pr-3 py-2 shadow hover:shadow-md bg-white dark:bg-slate-800 placeholder:text-slate-500 focus:to-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-300 ease-in-out [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
        name="q"
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Search"
        type="search"
        value={query}
      />
      <div className="absolute inset-y-0 left-2 flex items-center pr-3 pointer-events-none">
        {!searching ? (
          <IoSearch className="text-slate-500" />
        ) : (
          <HiArrowPath className="text-slate-500 animate-spin" />
        )}
      </div>
      {q && (
        <button
          type="submit"
          className="group cursor-pointer absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => {
            setQuery("");
          }}
        >
          <IoCloseSharp className="w-4 h-4 text-slate-900 group-hover:text-black dark:text-slate-100 group-hover:dark:text-slate-200" />
        </button>
      )}
    </div>
  );

  const sortField = (
    <label className="relative flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
      Sort By
      <select
        name="sort"
        className="bg-white dark:bg-slate-800 placeholder:text-slate-500 shadow hover:shadow-md rounded-full pl-3 pr-8 py-2 appearance-none focus:to-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-300 ease-in-out"
        defaultValue={Sort.Relevance}
      >
        {Object.values(Sort).map((sortOption) => (
          <option key={sortOption} value={sortOption}>
            {sortOption}
          </option>
        ))}
      </select>
      <IoChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900 dark:text-slate-100" />
    </label>
  );

  const mobileView = (
    <Form
      className="w-full max-w-[1400px]"
      role="search"
      onChange={handleSubmit}
    >
      <div
        data-testid="search-form-mobile-view"
        className="flex flex-col gap-4 md:hidden"
      >
        <div className="flex justify-between items-center gap-2">
          {title}
          {sortField}
        </div>
        {searchField}
      </div>
    </Form>
  );

  const desktopView = (
    <Form
      className="w-full max-w-[1400px]"
      role="search"
      onChange={handleSubmit}
    >
      <div
        data-testid="search-form-desktop-view"
        className="hidden md:flex justify-between items-center gap-4 w-full"
      >
        {title}
        <div className="flex-grow flex gap-4 items-center max-w-[600px]">
          {searchField}
          {sortField}
        </div>
      </div>
    </Form>
  );

  return (
    <>
      {mobileView}
      {desktopView}
    </>
  );
};

const ArtCard = ({ artwork }: { artwork: ArtworkOverview }) => {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const { id, title, artist, image, startingPrice, averageRating } = artwork;

  const ArtWorkTitle = (
    <div className="w-full flex justify-between items-center">
      <h3 className="text-slate-900 dark:text-slate-50 xl:text-slate-50 text-base sm:text-xl font-bold font-oswald">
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
      src={image.uri}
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
      <div
        className={`absolute inset-0 ${
          navigation.state === "loading"
            ? "bg-slate-200/50 dark:bg-slate-900/50"
            : "pointer-events-none"
        }`}
      ></div>
    </div>
  );
};

const Artworks = ({ loaderData }: Route.ComponentProps) => {
  const { artworksConnection, q } = loaderData;
  const [artworks, setArtworks] = useState<ArtworksConnection>(
    artworksConnection ?? {},
  );

  const artworksEdges = artworks?.edges ?? [];

  const width = useResponsiveWidth();

  const scrollY = useScrollPosition();
  const showBackToTop =
    typeof window !== "undefined" && scrollY > window.innerHeight;

  // Number of columns based on the screen width, use tailwinds css md and xl as breakpoints
  const numberOfColumns = width >= 1280 ? 3 : width >= 768 ? 2 : 1;

  useEffect(() => {
    setArtworks(artworksConnection ?? {});
  }, [artworksConnection]);

  const loadMore = async (): Promise<void> => {
    if (!artworks?.pageInfo?.hasNextPage) return;
    console.log("Loading more artworks...");
    const newArtworksConnection = await allArtworks({
      searchTerm: q ?? "",
      page: artworks.pageInfo.currentPage + 1,
      limit: ARTWORKS_PAGE_SIZE,
    });

    setArtworks((prevArtworks) => ({
      totalCount: newArtworksConnection.totalCount,
      pageInfo: newArtworksConnection.pageInfo,
      edges: [...prevArtworks.edges, ...newArtworksConnection.edges],
    }));
  };

  const { lastElementRef, isLoading } = useInfiniteScroll(
    loadMore,
    artworks.pageInfo.hasNextPage,
  );

  const createMasonryGridColumns = (
    artworksEdges: ArtworkEdge[],
    numberOfCols: number,
  ): ArtworkEdge[][] => {
    const columns: ArtworkEdge[][] = Array.from(
      { length: numberOfCols },
      () => [],
    );
    const heightOfTheColumns: number[] = Array.from(
      { length: numberOfCols },
      () => 0,
    );

    artworksEdges.forEach((artworkEdge) => {
      const shortestColumn = heightOfTheColumns.indexOf(
        Math.min(...heightOfTheColumns),
      );

      columns[shortestColumn].push(artworkEdge);
      heightOfTheColumns[shortestColumn] += artworkEdge.node.heightToWidthRatio;
    });

    return columns;
  };

  return (
    <div
      data-testid="artworks"
      className="py-24 md:py-28 xl:py-32 px-6 flex-grow text-slate-900 dark:text-slate-200 flex flex-col gap-4 md:gap-8 items-center bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      <SearchForm q={q} />
      {!artworksEdges.length ? (
        <div className="w-full max-w-[1400px]">
          <h2 className="mt-8 text-xl text-center font-bold text-slate-600 dark:text-slate-300">
            No artworks found
          </h2>
        </div>
      ) : (
        <>
          <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {createMasonryGridColumns(artworksEdges, numberOfColumns).map(
              (column, index) => (
                <div key={index} className="flex flex-col gap-4">
                  {column.map((artworkEdge) => {
                    const artwork = artworkEdge.node;
                    if (artworkEdge.cursor === artworks.pageInfo.endCursor) {
                      return (
                        <div key={artwork.id} ref={lastElementRef}>
                          <ArtCard key={artwork.id} artwork={artwork} />
                        </div>
                      );
                    }
                    return <ArtCard key={artwork.id} artwork={artwork} />;
                  })}
                </div>
              ),
            )}
          </div>
          <AnimatePresence>
            {isLoading ? (
              <motion.div
                key="load-more-artworks"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-8 flex justify-center items-center"
              >
                <Loading
                  iconSize="w-6 h-6 md:w-8 md:h-8 xl:w-10 xl:h-10"
                  loadingText="Loading More Art..."
                  fontSize="text-sm"
                />
              </motion.div>
            ) : (
              !artworks.pageInfo.hasNextPage && (
                <motion.div
                  key="no-more-artworks-available"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 flex justify-center items-center"
                >
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">
                    No more artworks available.
                  </p>
                </motion.div>
              )
            )}
          </AnimatePresence>
          <a
            href="#top"
            data-testid="back-to-top-button"
            className={`fixed left-4 bottom-4 sm:left-auto sm:right-4 flex p-3 justify-center items-center text-white font-bold bg-rose-700 dark:bg-rose-600 rounded-full shadow-[0px_2px] shadow-rose-950 dark:shadow-rose-900 cursor-pointer hover:bg-rose-800 dark:hover:bg-rose-700 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out ${showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 -z-1"}`}
          >
            <FaArrowUp className="w-6 h-6 fill-current" />
          </a>
        </>
      )}
    </div>
  );
};

export default Artworks;
