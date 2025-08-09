interface BaseArtworkApiData {
  id: number;
  title: string;
  artist_title: string;
  image_id: string;
  artwork_type_title: string;
}

export interface FeaturedArtworkApiData extends BaseArtworkApiData {
  description: string | null;
}

interface Thumbnail {
  lqip: string;
  width: number;
  height: number;
  alt_text: string;
}

export interface ArtworkOverviewApiData extends BaseArtworkApiData {
  thumbnail: Thumbnail;
}

interface BaseArtworkSearchApiResponse {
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

export interface FeaturedArtworkApiResponse
  extends BaseArtworkSearchApiResponse {
  data: FeaturedArtworkApiData[];
}

export interface AllArtworkApiResponse extends BaseArtworkSearchApiResponse {
  data: ArtworkOverviewApiData[];
}

interface BaseArtwork {
  id: number;
  title: string;
  artist: string;
  image: string;
  averageRating: number;
  startingPrice: number;
}

export interface FeaturedArtwork extends BaseArtwork {
  description: string | null;
  reviewsCount: number;
}

export interface ArtworkOverview extends BaseArtwork {
  heightToWidthRatio: number;
}

export interface ArtworkEdge {
  cursor: number;
  node: ArtworkOverview;
}

interface PageInfo {
  startCursor: number;
  endCursor: number;
  currentPage: number;
  hasNextPage: boolean;
}

export interface ArtworksConnection {
  totalCount: number;
  edges: ArtworkEdge[];
  pageInfo: PageInfo;
}

export enum SortBy {
  Artist = "ARTIST",
  PriceAsc = "PRICE_ASC",
  PriceDesc = "PRICE_DESC",
  Rating = "RATING",
  Title = "TITLE",
}
