export interface Size {
  width: number;
  height: number;
  price: number;
}

export interface Review {
  name: string;
  date: string;
  rating: number;
  text: string;
}

export interface Image {
  uri: string;
  height: number;
  width: number;
}

export interface Artwork {
  id: number;
  title: string | null;
  artist: string | null;
  image: Image;
  description: string | null;
  sizes: Size[];
  reviews: Review[];
}

export interface FeaturedArtwork extends Artwork {
  startingPrice: number;
  averageRating: number;
  reviewsCount: number;
}

export interface ArtworkOverview extends FeaturedArtwork {
  relevanceScore: number;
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

export enum Sort {
  Artist = "Artist",
  Rating = "Rating",
  Title = "Title",
  Relevance = "Relevance",
  PriceAsc = "Price: Low to High",
  PriceDesc = "Price: High to Low",
}

export interface ShoppingCartItem {
  id: string;
  title: string;
  artist: string;
  image: Image;
  size: Size;
  quantity: number;
}
