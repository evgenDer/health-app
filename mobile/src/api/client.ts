// The API the app calls (FastAPI in src/healthapp/api). EXPO_PUBLIC_API_URL is read at build time;
// on a phone in Expo Go set it to your Mac's address, e.g. http://192.168.1.20:8000.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!r.ok) throw new Error(`${init?.method ?? 'GET'} ${path} failed: ${r.status}`);
  return (await r.json()) as T;
}

export async function getAreas(): Promise<string[]> {
  return (await request<{ areas: string[] }>('/me/areas')).areas;
}

export async function putAreas(areas: readonly string[]): Promise<string[]> {
  const body = JSON.stringify({ areas });
  return (await request<{ areas: string[] }>('/me/areas', { method: 'PUT', body })).areas;
}
