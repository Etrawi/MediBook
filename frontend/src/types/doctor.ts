import type { User } from "./user";

export interface Author {
  _id: string;
  name: string;
  bio?: string;
  email?: string;
}

export interface Doctor {
  _id: string;
  title: string;
  description: string;
  price: number;
  discount?: number;
  category: string;
  doctorCover?: string;
  doctorSliderImages?: string[];
  author: Author | string;
  professor?: User | string;
  tags: string[];
  isPublished: boolean;
  address?: string; 
  dateCreated?: string;
}

export interface EnrollmentItem {
  enrolledAt: string;
  doctor: Doctor;
}