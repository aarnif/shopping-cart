import axios from "axios";
import type {
  FeaturedArtworkApiResponse,
  AllArtworkApiResponse,
  FeaturedArtworkApiData,
  ArtworkOverviewApiData,
  FeaturedArtwork,
  ArtworksConnection,
} from "../types";

const fetchArtworks = async <T>(searchParams: {
  q?: string;
  limit?: number;
  page?: number;
  fields: string[];
}) => {
  const { q, limit = 30, page = 1, fields } = searchParams;

  const response = await axios.post<T>(
    `https://api.artic.edu/api/v1/artworks/search?limit=${limit}&page=${page}`,
    {
      ...(q && { q }),
      query: {
        terms: {
          "artwork_type_title.keyword": ["Painting", "Drawing and Watercolor"],
        },
      },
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
  page = 1,
  limit = 30,
}: {
  searchTerm?: string;
  page?: number;
  limit?: number;
} = {}): Promise<ArtworksConnection> => {
  const artworks = await fetchArtworks<AllArtworkApiResponse>({
    q: searchTerm,
    page,
    limit,
    fields: [
      "id",
      "title",
      "artist_title",
      "image_id",
      "artwork_type_title",
      "thumbnail",
    ],
  });

  return {
    totalCount: artworks.pagination.total,
    edges: artworks.data.map(
      (artwork: ArtworkOverviewApiData, index: number) => ({
        cursor: artworks.pagination.offset + index + 1,
        node: {
          id: artwork.id,
          title: artwork.title,
          artist: artwork.artist_title,
          image: buildImageUrl(artworks.config.iiif_url, artwork.image_id),
          heightToWidthRatio:
            artwork.thumbnail.height / artwork.thumbnail.width || 1,
          averageRating: 0,
          startingPrice: 100,
        },
      })
    ),
    pageInfo: {
      startCursor: artworks.pagination.offset + 1,
      endCursor: artworks.pagination.offset + artworks.data.length,
      currentPage: artworks.pagination.current_page,
      hasNextPage:
        artworks.pagination.current_page < artworks.pagination.total_pages,
    },
  };
};
