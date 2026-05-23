export const API_URL = import.meta.env.VITE_API_URL as string;

export async function getPets() {
  const res = await fetch(`${API_URL}/pets`, { credentials: 'omit' });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createAdoption(payload: {
  petId: number;
  applicantName: string;
  email: string;
  phone: string;
  message?: string;
}) {
  const res = await fetch(`${API_URL}/adoptions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
