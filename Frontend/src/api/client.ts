import axios from 'axios';

// Single axios instance the whole app shares. Point this at the
// Orchestrator/API-gateway base URL once the FastAPI backend is live —
// every api/*.ts file below is written against the same endpoint
// shapes listed in the SRS (section 11, API Overview), so switching
// USE_DUMMY_DATA to false is the only change most screens need.
export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.your-domain.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

// Flip this once the backend endpoints below are reachable. Every
// api/*.ts module checks it before deciding between the dummy data
// and a live apiClient call.
export const USE_DUMMY_DATA =
  process.env.EXPO_PUBLIC_USE_DUMMY_DATA === "true";
  
export const simulateLatency = <T>(value: T, ms = 350): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
