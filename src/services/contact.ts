const API_URL = import.meta.env.VITE_API_URL;

export type ContactPayload = { name: string; email: string; message: string };

export async function sendEmail(payload: ContactPayload) {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok)
    throw new Error(`Contact request failed: ${response.status}`);
}
