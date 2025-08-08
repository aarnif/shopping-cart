import axios from "axios";
import type {
  ArtworkSearchApiResponse,
  FeaturedArtworkApiData,
  FeaturedArtwork,
} from "../types";

export const featuredArtworks = async (): Promise<FeaturedArtwork[]> => {
  const response = await axios.get<ArtworkSearchApiResponse>(
    "https://api.artic.edu/api/v1/artworks/search",
    {
      params: {
        "query[terms][artwork_type_title.keyword][]": [
          "Painting",
          "Drawing and Watercolor",
        ],
        fields: "id,title,artist_title,image_id,description,artwork_type_title",
        limit: 100,
        page: 1,
      },
    }
  );

  const artworks = response.data;
  // Currently featured artworks are just random selection from the first 100 results
  const shuffled = artworks.data.sort(() => 0.5 - Math.random());
  const selectedArtworks = shuffled.slice(0, 10);

  return selectedArtworks.map((artwork: FeaturedArtworkApiData) => ({
    id: artwork.id,
    title: artwork.title,
    artist: artwork.artist_title,
    image:
      artworks.config.iiif_url +
      "/" +
      artwork.image_id +
      "/full/843,/0/default.jpg",
    description: artwork.description,
    averageRating: 0,
    startingPrice: 100,
    reviewsCount: 0,
  }));
};
