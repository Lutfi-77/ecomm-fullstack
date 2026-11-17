// app/lib/api/errorHandler.ts
import axios from 'axios';
import type { BackendErrorResponse, AppApiError } from './error.types';

export function handleApiError(error: unknown): AppApiError {
  // 1. Tangani jika error BUKAN dari Axios (misal bug sintaks JavaScript/render)
  if (!axios.isAxiosError(error)) {
    return {
      message:
        error instanceof Error ? error.message : 'Terjadi kesalahan internal.',
      fieldErrors: {},
    };
  }

  // 2. Tangani jika Jaringan Mati / Server Belum Dinyalakan (Tidak ada respon balik)
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return {
        message:
          'Koneksi waktu habis (timeout). Server terlalu lambat merespon.',
        fieldErrors: {},
      };
    }
    return {
      message:
        'Tidak dapat terhubung ke server. Periksa koneksi internet atau status backend Anda.',
      fieldErrors: {},
    };
  }

  const { status, data } = error.response;
  const backendData = data as BackendErrorResponse;
  const fieldErrors: Record<string, string> = {};

  // 3. Tangani jika Backend Mengembalikan Error Validasi Zod (Array errors)
  if (backendData?.errors && Array.isArray(backendData.errors)) {
    backendData.errors.forEach((item) => {
      fieldErrors[item.field] = item.message;
    });

    return {
      status,
      message: backendData.message || 'Validasi data gagal.',
      fieldErrors,
    };
  }

  // 4. Tangani jika Server Backend Meledak / Crash (500, 502, 503)
  if (status >= 500) {
    return {
      status,
      message:
        'Server sedang mengalami gangguan teknis. Silakan coba beberapa saat lagi.',
      fieldErrors: {},
    };
  }

  // 5. Tangani Error Bisnis Biasa (409 Conflict, 400 Bad Request, 404 Not Found)
  return {
    status,
    message:
      backendData?.message || error.message || 'Gagal memproses permintaan.',
    fieldErrors: {},
  };
}
