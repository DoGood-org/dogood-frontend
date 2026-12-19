import axios from 'axios';

const BACKEND =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export const apiServerGuest = axios.create({
  baseURL: BACKEND,
});

export const apiServerAuth = axios.create({
  baseURL: BACKEND,
  withCredentials: true,
});
