/**
 * Functionality: Utility function for conditionally joining Tailwind CSS class names.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
