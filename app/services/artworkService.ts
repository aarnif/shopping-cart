import axios from "axios";
import type {
  ArtworkSearchApiResponse,
  ArtworkOverviewApiData,
  ArtworkOverview,
} from "../types";

export const featuredArtworks = async (): Promise<ArtworkOverview[]> => {
  const response = await axios.get<ArtworkSearchApiResponse>(
    "https://api.artic.edu/api/v1/artworks/search",
    {
      params: {
        page: Math.floor(Math.random() * 10) + 1,
        limit: 100,
        q: "painting",
        query: JSON.stringify({
          bool: {
            must: [
              {
                term: {
                  "classification_titles.keyword": "painting",
                },
              },
              {
                exists: {
                  field: "title",
                },
              },
              {
                exists: {
                  field: "artist_title",
                },
              },
              {
                exists: {
                  field: "image_id",
                },
              },
              {
                exists: {
                  field: "description",
                },
              },
            ],
          },
        }),
        fields:
          "id,title,artist_title,image_id,description,classification_titles",
      },
    }
  );

  const artworks = response.data;
  // Currently featured artworks are just random selection from the first 100 results
  const shuffled = artworks.data.sort(() => 0.5 - Math.random());
  const selectedArtworks = shuffled.slice(0, 10);

  return selectedArtworks.map((artwork: ArtworkOverviewApiData) => ({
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
