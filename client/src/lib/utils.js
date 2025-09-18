import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const VITE_CURRENCY = '₹'

// export const BASE_URL = 'http://localhost:4000'
export const BASE_URL = 'https://greencart-ff0z.onrender.com'