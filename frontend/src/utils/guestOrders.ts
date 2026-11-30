export type GuestOrderRef = { id: string; token: string };

const KEY = "guestOrders";

export const getGuestOrders = (): GuestOrderRef[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed)
      ? parsed.filter(
          (o) => typeof o?.id === "string" && typeof o?.token === "string",
        )
      : [];
  } catch {
    return [];
  }
};

export const addGuestOrder = (entry: GuestOrderRef) => {
  try {
    const orders = getGuestOrders().filter((o) => o.id !== entry.id);
    // keep the newest 50 (backend accepts up to 50 per request)
    localStorage.setItem(KEY, JSON.stringify([entry, ...orders].slice(0, 50)));
  } catch {
    // storage unavailable (private mode etc.) — nothing to do
  }
};

export const clearGuestOrders = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
};
