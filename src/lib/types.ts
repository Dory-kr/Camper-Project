export interface GalleryImage {
  id?: string;
  camperId?: string;
  thumb: string;
  original: string;
  order?: number;
}

export interface Review {
  id?: string;
  camperId?: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt?: string;
}

export type Amenities = unknown;

export interface CamperListItem {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: Amenities;
  coverImage: string | { thumb?: string; original?: string } | null;
  totalReviews: number;
  description?: string;
}

export interface CamperDetails {
  id: string;
  name: string;
  price: number;
  rating: number;
  totalReviews: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: Amenities;
  gallery: GalleryImage[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CampersResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: CamperListItem[];
}

export interface FiltersResponse {
  forms: unknown;
  transmissions: unknown;
  engines: unknown;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface Filters {
  location: string;
  form: string;
  engine: string;
  transmission: string;
}

export interface BookingData {
  name: string;
  email: string;
}

export interface BookingResponse {
  message: string;
}