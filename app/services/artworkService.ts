import type {
  FeaturedArtwork,
  ArtworksConnection,
  Artwork,
  ArtworkOverview,
} from "../types";
import { Sort } from "../types";
import { data } from "../data";

const selectRandomArtworks = (number: number = 10): FeaturedArtwork[] => {
  const shuffled = [...data].sort(() => 0.5 - Math.random());
  const selectedArtworks = shuffled.slice(0, number);

  const result = selectedArtworks.map((artwork: Artwork) => ({
    ...artwork,
    startingPrice: artwork.sizes[0].price,
    averageRating:
      artwork.reviews.length > 0
        ? artwork.reviews.reduce((acc, review) => acc + review.rating, 0) /
          artwork.reviews.length
        : 0,
    reviewsCount: artwork.reviews.length,
  }));

  return result;
};

// Created with GitHub Copilot (Claude Sonnet 4)
const calculateRelevanceScore = (
  artwork: Artwork,
  searchTerm: string,
): number => {
  const searchLower = searchTerm.toLowerCase();
  const title = artwork.title?.toLowerCase() || "";
  const artist = artwork.artist?.toLowerCase() || "";
  const description = artwork.description?.toLowerCase() || "";

  let score = 0;

  // Exact matches (highest weight)
  if (title === searchLower) score += 100;
  if (artist === searchLower) score += 90;

  // Start of field matches (high weight)
  if (title.startsWith(searchLower)) score += 50;
  if (artist.startsWith(searchLower)) score += 45;
  if (description.startsWith(searchLower)) score += 20;

  // Word boundary matches (medium-high weight)
  const titleWords = title.split(/\s+/);
  const artistWords = artist.split(/\s+/);
  const descriptionWords = description.split(/\s+/);

  titleWords.forEach((word) => {
    if (word === searchLower) score += 40;
    else if (word.startsWith(searchLower)) score += 25;
  });

  artistWords.forEach((word) => {
    if (word === searchLower) score += 35;
    else if (word.startsWith(searchLower)) score += 20;
  });

  descriptionWords.forEach((word) => {
    if (word === searchLower) score += 15;
    else if (word.startsWith(searchLower)) score += 8;
  });

  // Contains matches (lower weight)
  if (title.includes(searchLower) && !title.startsWith(searchLower))
    score += 15;
  if (artist.includes(searchLower) && !artist.startsWith(searchLower))
    score += 12;
  if (description.includes(searchLower) && !description.startsWith(searchLower))
    score += 5;

  // Bonus for shorter fields (more precise matches)
  if (title.includes(searchLower)) {
    score += Math.max(0, 20 - title.length / 5);
  }
  if (artist.includes(searchLower)) {
    score += Math.max(0, 15 - artist.length / 5);
  }

  return score;
};

export const featuredArtworks = (): Promise<{
  carousel: FeaturedArtwork[];
  bestSellers: FeaturedArtwork[];
  featured: FeaturedArtwork[];
  newArtists: FeaturedArtwork[];
  editorsPicks: FeaturedArtwork[];
}> => {
  const artworks = selectRandomArtworks(50);
  return new Promise((resolve) => {
    setTimeout(
      () => {
        const result = {
          carousel: artworks.slice(0, 10),
          bestSellers: artworks.slice(10, 20),
          featured: artworks.slice(20, 30),
          newArtists: artworks.slice(30, 40),
          editorsPicks: artworks.slice(40, 50),
        };

        resolve(result);
      },
      300 + Math.random() * 200,
    ); // 300-500ms delay
  });
};

export const allArtworks = ({
  searchTerm = "",
  sort = Sort.Relevance,
  page = 0,
  limit = 30,
}: {
  searchTerm?: string;
  sort?: Sort;
  page?: number;
  limit?: number;
} = {}): Promise<ArtworksConnection> => {
  return new Promise((resolve) => {
    setTimeout(
      () => {
        let filteredArtworks: ArtworkOverview[] = [...data].map(
          (artwork: Artwork) => ({
            ...artwork,
            relevanceScore: 0,
            heightToWidthRatio: artwork.image.height / artwork.image.width,
            startingPrice: artwork.sizes[0].price,
            averageRating:
              artwork.reviews.length > 0
                ? artwork.reviews.reduce(
                    (acc, review) => acc + review.rating,
                    0,
                  ) / artwork.reviews.length
                : 0,
            reviewsCount: artwork.reviews.length,
          }),
        );

        if (searchTerm) {
          const artworksWithScores = filteredArtworks
            .map((artwork) => ({
              ...artwork,
              relevanceScore: calculateRelevanceScore(artwork, searchTerm),
            }))
            .filter((artwork) => artwork.relevanceScore > 0);

          filteredArtworks = artworksWithScores;
        }

        switch (sort) {
          case Sort.Artist:
            filteredArtworks = filteredArtworks.sort((a, b) => {
              const artistA = a.artist || "";
              const artistB = b.artist || "";
              const artistComparison = artistA.localeCompare(artistB);
              return artistComparison !== 0 ? artistComparison : a.id - b.id;
            });
            break;
          case Sort.Rating:
            filteredArtworks = filteredArtworks.sort((a, b) => {
              const ratingA = a.averageRating || 0;
              const ratingB = b.averageRating || 0;
              const ratingComparison = ratingB - ratingA;
              return ratingComparison !== 0 ? ratingComparison : a.id - b.id;
            });
            break;
          case Sort.Title:
            filteredArtworks = filteredArtworks.sort((a, b) => {
              const titleA = a.title || "";
              const titleB = b.title || "";
              const titleComparison = titleA.localeCompare(titleB);
              return titleComparison !== 0 ? titleComparison : a.id - b.id;
            });
            break;
          case Sort.PriceAsc:
            filteredArtworks = filteredArtworks.sort((a, b) => {
              const priceA = a.startingPrice || 0;
              const priceB = b.startingPrice || 0;
              const priceComparison = priceA - priceB;
              return priceComparison !== 0 ? priceComparison : a.id - b.id;
            });
            break;
          case Sort.PriceDesc:
            filteredArtworks = filteredArtworks.sort((a, b) => {
              const priceA = a.startingPrice || 0;
              const priceB = b.startingPrice || 0;
              const priceComparison = priceB - priceA;
              return priceComparison !== 0 ? priceComparison : a.id - b.id;
            });
            break;
          case Sort.Relevance:
            if (searchTerm) {
              filteredArtworks = filteredArtworks.sort((a, b) => {
                const scoreA = a.relevanceScore;
                const scoreB = b.relevanceScore;
                const scoreComparison = scoreB - scoreA;
                return scoreComparison !== 0 ? scoreComparison : a.id - b.id;
              });
            }
            break;
        }

        const offset = page * limit;
        const paginatedArtworks = filteredArtworks.slice(
          offset,
          offset + limit,
        );

        const result = {
          totalCount: filteredArtworks.length,
          edges: paginatedArtworks.map(
            (artwork: ArtworkOverview, index: number) => ({
              cursor: offset + index,
              node: artwork,
            }),
          ),
          pageInfo: {
            startCursor: offset,
            endCursor: offset + paginatedArtworks.length - 1,
            currentPage: page,
            hasNextPage: offset + limit < filteredArtworks.length,
          },
        };

        resolve(result);
      },
      400 + Math.random() * 300,
    ); // 400-700ms delay
  });
};

export const findArtworkById = (id: number): Promise<Artwork | null> => {
  return new Promise((resolve) => {
    setTimeout(
      () => {
        const artwork = data.find((artwork) => artwork.id === id);
        resolve(artwork || null);
      },
      200 + Math.random() * 150,
    ); // 200-350ms delay
  });
};
