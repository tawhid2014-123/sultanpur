/**
 * API Hooks — Sultanpur High School ERP
 * Uses React Query (TanStack Query) for caching, loading states & refetch
 */

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

const api = axios.create({ baseURL: API_BASE });

// ─── Types (mirror Django models) ────────────────────────────────
export interface Notice {
  id: number;
  title: string;
  title_bn: string;
  description: string;
  description_bn: string;
  category: "academic" | "administrative" | "events" | "results";
  pdf_file: string;
  thumbnail?: string;
  slug: string;
  is_important: boolean;
  view_count: number;
  published_at: string;
}

export interface Teacher {
  id: number;
  full_name: string;
  full_name_bn: string;
  designation: string;
  subject: string;
  subject_bn: string;
  photo?: string;
  email?: string;
  joining_date?: string;
  order: number;
}

export interface Student {
  id: number;
  student_id: string;
  full_name: string;
  full_name_bn: string;
  gender: string;
  roll_number: number;
  class_name: string;
  photo?: string;
}

export interface Result {
  id: number;
  subject: number;
  subject_name: string;
  subject_code: string;
  marks: number;
  grade: string;
  gpa: number;
  is_absent: boolean;
}

export interface GalleryPhoto {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface GalleryEvent {
  id: number;
  title: string;
  title_bn: string;
  description: string;
  event_date: string;
  slug: string;
  photos: GalleryPhoto[];
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ─── Notice Hooks ─────────────────────────────────────────────────
export function useNotices(params?: {
  category?: string;
  search?: string;
  is_important?: boolean;
  page?: number;
}) {
  return useQuery<PaginatedResponse<Notice>>({
    queryKey: ["notices", params],
    queryFn: async () => {
      const { data } = await api.get("/notices/", { params });
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useNotice(slug: string) {
  return useQuery<Notice>({
    queryKey: ["notice", slug],
    queryFn: async () => {
      const { data } = await api.get(`/notices/${slug}/`);
      return data;
    },
    enabled: !!slug,
  });
}

// ─── Teacher Hooks ────────────────────────────────────────────────
export function useTeachers(search?: string) {
  return useQuery<PaginatedResponse<Teacher>>({
    queryKey: ["teachers", search],
    queryFn: async () => {
      const { data } = await api.get("/teachers/", {
        params: search ? { search } : undefined,
      });
      return data;
    },
    staleTime: 1000 * 60 * 10,
  });
}

// ─── Student Hooks ────────────────────────────────────────────────
export function useStudentResults(studentId: number, examId?: number) {
  return useQuery({
    queryKey: ["student-results", studentId, examId],
    queryFn: async () => {
      const { data } = await api.get(`/students/${studentId}/results/`, {
        params: examId ? { exam: examId } : undefined,
      });
      return data as { full_name: string; roll_number: number; results: Result[] };
    },
    enabled: !!studentId,
  });
}

// ─── Gallery Hooks ────────────────────────────────────────────────
export function useGallery() {
  return useQuery<PaginatedResponse<GalleryEvent>>({
    queryKey: ["gallery"],
    queryFn: async () => {
      const { data } = await api.get("/gallery/");
      return data;
    },
    staleTime: 1000 * 60 * 15,
  });
}

export function useGalleryEvent(slug: string) {
  return useQuery<GalleryEvent>({
    queryKey: ["gallery-event", slug],
    queryFn: async () => {
      const { data } = await api.get(`/gallery/${slug}/`);
      return data;
    },
    enabled: !!slug,
  });
}

// ─── Global Search ────────────────────────────────────────────────
export function useGlobalSearch(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: async () => {
      const { data } = await api.get("/search/", { params: { q: query } });
      return data as {
        students: Student[];
        teachers: Teacher[];
        notices: Notice[];
      };
    },
    enabled: query.length >= 2,
    staleTime: 1000 * 30,
  });
}
