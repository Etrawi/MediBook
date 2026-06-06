import { assetUrl } from "../network/apiClient";

export const DEFAULT_DOCTOR_IMAGE = "/doctor-default.webp";

export function getDoctorImageUrl(doctorCover?: string | null): string {
  if (doctorCover?.trim()) {
    const path = doctorCover.startsWith("/uploads/") ? doctorCover : `/uploads/${doctorCover}`;
    return assetUrl(path);
  }
  return DEFAULT_DOCTOR_IMAGE;
}