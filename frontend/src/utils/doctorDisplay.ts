import type { Doctor } from "../types/doctor";
import { ALL_SPECIALTIES } from "./specialties";

export function getDoctorRating(doctorId: string): number {
  let hash = 0;
  for (let i = 0; i < doctorId.length; i++) hash += doctorId.charCodeAt(i);
  return 4.5 + (hash % 5) / 10;
}

export function getReviewCount(doctorId: string): number {
  let hash = 0;
  for (let i = 0; i < doctorId.length; i++) hash += doctorId.charCodeAt(i) * 3;
  return 120 + (hash % 900);
}

export function getLessonCount(doctor: Doctor): number {
  return Math.max(8, (doctor.tags?.length || 3) * 4);
}

export function getDurationLabel(doctor: Doctor): string {
  const mins = getLessonCount(doctor) * 12;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

export const CATEGORY_ICONS: Record<string, string> = ALL_SPECIALTIES.reduce(
  (acc, spec) => {
    acc[spec.id] = spec.icon;
    return acc;
  },
  {} as Record<string, string>
);