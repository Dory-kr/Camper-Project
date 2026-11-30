import axios from 'axios';
import type {
  BookingData,
  BookingResponse,
  CamperDetails,
  CampersResponse,
  Filters,
  FiltersResponse,
  Review,
} from './types';

export const PAGE_SIZE = 4;

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'https://campers-api.goit.study',
});

export async function fetchCampers(page: number, filters: Filters): Promise<CampersResponse> {
  const params: Record<string, string | number> = { page, perPage: PAGE_SIZE };
  (Object.keys(filters) as (keyof Filters)[]).forEach((key) => {
    const value = filters[key].trim();
    if (value) params[key] = value;
  });

  let data;
  try {
    ({ data } = await api.get('/campers', { params }));
  } catch (e) {
    if (axios.isAxiosError(e) && e.response?.status === 404) {
      return { page, perPage: PAGE_SIZE, total: 0, totalPages: 0, campers: [] };
    }
    throw e;
  }

  const campers = Array.isArray(data) ? data : (data?.campers ?? []);
  const total: number = typeof data?.total === 'number' ? data.total : campers.length;
  const totalPages: number =
    typeof data?.totalPages === 'number' ? data.totalPages : Math.ceil(total / PAGE_SIZE);
  return { page: data?.page ?? page, perPage: data?.perPage ?? PAGE_SIZE, total, totalPages, campers };
}

export async function fetchFilters(): Promise<FiltersResponse> {
  const { data } = await api.get<FiltersResponse>('/campers/filters');
  return data;
}

export async function fetchCamper(id: string): Promise<CamperDetails> {
  const { data } = await api.get<CamperDetails>(`/campers/${id}`);
  return data;
}

export async function fetchReviews(id: string): Promise<Review[]> {
  const { data } = await api.get(`/campers/${id}/reviews`);
  return Array.isArray(data) ? data : (data?.reviews ?? []);
}

export async function bookCamper(id: string, body: BookingData): Promise<BookingResponse> {
  const { data } = await api.post<BookingResponse>(`/campers/${id}/booking-requests`, body);
  return data;
}