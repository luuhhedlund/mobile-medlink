import { HttpErrorResponse } from '@angular/common/http';

// Extracts a user-friendly message from a backend error response.
// The med-link-backend returns errors as { error: "message" } (and Zod
// validation errors as { error: "Dados inválidos.", details: [...] }).
export function getApiErrorMessage(err: unknown, fallback = 'Ocorreu um erro. Tente novamente.'): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Não foi possível conectar ao servidor. Verifique se o backend está em execução.';
    }
    const body = err.error;
    if (body && typeof body === 'object' && typeof body.error === 'string') {
      return body.error;
    }
    if (typeof body === 'string' && body.length) {
      return body;
    }
  }
  return fallback;
}
