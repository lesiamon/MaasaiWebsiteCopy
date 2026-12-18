const BASE = "https://cqajqyhrxzbuygsrcjyz.supabase.co/functions/v1/make-server-f7380088/admin";

function token() {
  return localStorage.getItem("admin_token") || "";
}

function headers() {
  return { "Content-Type": "application/json", Authorization: `Bearer ${token()}` };
}

async function req(method: string, path: string, body?: any) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json()).error || res.statusText);
  return res.json();
}

export const api = {
  login: (password: string) =>
    fetch(`${BASE}/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }).then(r => r.json()),

  logout: () => req("POST", "/logout"),
  verify: () => req("GET", "/verify"),

  getBeadwork: () => req("GET", "/beadwork"),
  addBeadwork: (data: any) => req("POST", "/beadwork", data),
  updateBeadwork: (id: string, data: any) => req("PUT", `/beadwork/${id}`, data),
  deleteBeadwork: (id: string) => req("DELETE", `/beadwork/${id}`),

  getBooks: () => req("GET", "/books"),
  addBook: (data: any) => req("POST", "/books", data),
  updateBook: (id: string, data: any) => req("PUT", `/books/${id}`, data),
  deleteBook: (id: string) => req("DELETE", `/books/${id}`),

  getGallery: () => req("GET", "/gallery"),
  addGalleryImage: (data: any) => req("POST", "/gallery", data),
  updateGalleryImage: (id: string, data: any) => req("PUT", `/gallery/${id}`, data),
  deleteGalleryImage: (id: string) => req("DELETE", `/gallery/${id}`),

  getEvents: () => req("GET", "/events"),
  addEvent: (data: any) => req("POST", "/events", data),
  updateEvent: (id: string, data: any) => req("PUT", `/events/${id}`, data),
  deleteEvent: (id: string) => req("DELETE", `/events/${id}`),
};
