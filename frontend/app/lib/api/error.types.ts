// app/lib/api/error.types.ts

// Format error per field dari Zod backend Anda
export interface ZodFieldError {
  field: string;
  message: string;
}

// Format JSON yang dikembalikan Express errorHandler backend Anda
export interface BackendErrorResponse {
  success: boolean;
  message: string;
  errors?: ZodFieldError[]; // Ada jika error validasi Zod
}

// Format standar yang akan dipakai oleh seluruh komponen React di frontend
export interface AppApiError {
  message: string;
  status?: number;
  fieldErrors: Record<string, string>; // Contoh: { email: "Email sudah terdaftar" }
}
