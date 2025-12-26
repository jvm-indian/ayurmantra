// Read Vite env safely even without type definitions
const API_BASE = (
  (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_BASE) ||
  'http://localhost:7071/api'
);

export async function login(userId: string, role: string) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, role })
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

export async function ayurscan(payload: {
  userId: string;
  conditionMode: 'scalp' | 'digestion' | 'fatigue';
  imageBase64?: string;
  imageUrl?: string;
  symptoms?: string;
  formData?: Record<string, any>;
}) {
  const res = await fetch(`${API_BASE}/ayurscan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Scan failed');
  return res.json();
}

export async function activateRoutine(userId: string, remedy: any, scanId?: string) {
  const res = await fetch(`${API_BASE}/activateRoutine`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, remedy, scanId })
  });
  if (!res.ok) throw new Error('Activation failed');
  return res.json();
}

export async function chat(userId: string, message: string) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, message })
  });
  if (!res.ok) throw new Error('Chat failed');
  return res.json();
}

export async function stats() {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Stats failed');
  return res.json();
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const storage = {
  setUser(userId: string, role: string, token?: string) {
    localStorage.setItem('userId', userId);
    localStorage.setItem('userRole', role);
    if (token) localStorage.setItem('sessionToken', token);
  },
  getUserId(): string | null {
    return localStorage.getItem('userId');
  },
  saveRemedy(remedy: any) {
    localStorage.setItem('latestRemedy', JSON.stringify(remedy));
  },
  getRemedy(): any | null {
    const r = localStorage.getItem('latestRemedy');
    return r ? JSON.parse(r) : null;
  }
};
