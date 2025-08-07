export interface ArtworkOverviewApiData {
  id: number;
  title: string;
  artist_title: string;
  image_id: string;
  description: string | null;
  classification_titles: string[];
}

export interface ArtworkSearchApiResponse {
  data: ArtworkOverviewApiData[];
  info: {
    license_text: string;
    license_links: string[];
    version: string;
  };
  config: {
    iiif_url: string;
    website_url: string;
  };
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}

export interface ArtworkOverview {
  id: number;
  title: string;
  artist: string;
  image: string;
  description: string | null;
  averageRating: number;
  startingPrice: number;
  reviewsCount: number;
}
