import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** @typedef {import('clsx').ClassValue} ClassValue */

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num) {
  if (num >= 1e7) {
    return (num / 1e7).toFixed(1) + " Cr";
  }
  if (num >= 1e5) {
    return (num / 1e5).toFixed(1) + " L";
  }
  if (num >= 1e3) {
    return (num / 1e3).toFixed(1) + " K";
  }
  return num.toString();
}

export function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function throttle(fn, limit) {
  let inThrottle = false;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function generateId(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}