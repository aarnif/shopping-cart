import axios from "axios";
import type {
  FeaturedArtworkApiResponse,
  AllArtworkApiResponse,
  FeaturedArtworkApiData,
  BaseArtworkApiData,
  FeaturedArtwork,
  ArtworksConnection,
} from "../types";
import { Sort } from "../types";

const fetchArtworks = async <T>(searchParams: {
  q?: string;
  sort?: string[];
  limit?: number;
  page?: number;
  fields: string[];
}) => {
  const { q, limit = 30, page = 1, fields, sort } = searchParams;

  const response = await axios.post<T>(
    `https://api.artic.edu/api/v1/artworks/search?limit=${limit}&page=${page}`,
    {
      ...(q && { q }),
      query: {
        terms: {
          "artwork_type_title.keyword": ["Painting", "Drawing and Watercolor"],
        },
      },
      sort: sort,
      fields,
    },
    {
      headers: { "Content-Type": "application/json" },
    }
  );

  return response.data;
};

const buildImageUrl = (baseUrl: string, imageId: string): string => {
  return `${baseUrl}/${imageId}/full/843,/0/default.jpg`;
};

const getImageDimensions = (
  src: string
): Promise<{ width: number; height: number }> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = reject;
    img.src = src;
  });

const calculateHeightToWidthRatioFromImage = async (
  imageSrc: string
): Promise<number> => {
  try {
    const { width, height } = await getImageDimensions(imageSrc);
    return height / width;
  } catch (error) {
    console.log("Error fetching image dimensions:", error);
    return 1;
  }
};

export const featuredArtworks = async (): Promise<FeaturedArtwork[]> => {
  const artworks = await fetchArtworks<FeaturedArtworkApiResponse>({
    limit: 100,
    fields: [
      "id",
      "title",
      "artist_title",
      "image_id",
      "description",
      "artwork_type_title",
    ],
  });

  // Currently featured artworks are just random selection from the first 100 results
  const shuffled = artworks.data.sort(() => 0.5 - Math.random());
  const selectedArtworks = shuffled.slice(0, 10);

  return selectedArtworks.map((artwork: FeaturedArtworkApiData) => ({
    id: artwork.id,
    title: artwork.title,
    artist: artwork.artist_title,
    image: buildImageUrl(artworks.config.iiif_url, artwork.image_id),
    description: artwork.description,
    averageRating: 0,
    startingPrice: 100,
    reviewsCount: 0,
  }));
};

export const allArtworks = async ({
  searchTerm = "",
  sort = Sort.Relevance,
  page = 1,
  limit = 30,
}: {
  searchTerm?: string;
  sort?: Sort;
  page?: number;
  limit?: number;
} = {}): Promise<ArtworksConnection> => {
  let order: string[];
  switch (sort) {
    case Sort.Artist:
      order = ["artist_title.keyword", "_score"];
      break;
    case Sort.Relevance:
      order = ["_score", "id"];
      break;
    case Sort.Title:
      order = ["title.keyword", "_score"];
      break;
    default:
      order = ["id"];
  }

  const artworks = await fetchArtworks<AllArtworkApiResponse>({
    q: searchTerm,
    sort: order,
    page,
    limit,
    fields: ["id", "title", "artist_title", "image_id", "artwork_type_title"],
  });

  const artworkPromises = artworks.data.map(
    async (artwork: BaseArtworkApiData, index: number) => {
      const imageUrl = buildImageUrl(
        artworks.config.iiif_url,
        artwork.image_id
      );

      let heightToWidthRatio: number =
        await calculateHeightToWidthRatioFromImage(imageUrl);

      return {
        cursor: artworks.pagination.offset + index + 1,
        node: {
          id: artwork.id,
          title: artwork.title,
          artist: artwork.artist_title,
          image: imageUrl,
          heightToWidthRatio,
          averageRating: 0,
          startingPrice: 100,
        },
      };
    }
  );

  const edges = await Promise.all(artworkPromises);

  return {
    totalCount: artworks.pagination.total,
    edges,
    pageInfo: {
      startCursor: artworks.pagination.offset + 1,
      endCursor: artworks.pagination.offset + artworks.data.length,
      currentPage: artworks.pagination.current_page,
      hasNextPage:
        artworks.pagination.current_page < artworks.pagination.total_pages,
    },
  };
};
