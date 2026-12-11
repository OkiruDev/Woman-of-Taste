import { BIZBRAIN_API_BASE_URL, PUBLIC_BIZBRAIN_CUTOVER } from "./api";

export const ADMIN_BOOKINGS_URL = PUBLIC_BIZBRAIN_CUTOVER
  ? new URL("/events/bookings", BIZBRAIN_API_BASE_URL).href
  : new URL("/admin/bookings", import.meta.env.VITE_ADMIN_URL ?? "https://admin.womanoftaste.co.za").href;
