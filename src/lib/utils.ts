export interface ErrorResponse {
  error: string;
  code: string;
}

export function createErrorResponse(error: string, code: string): ErrorResponse {
  return { error, code };
}

export function validateEnv(key: string): string {
  const value = process.env[key];
  if (!value || value.trim().length === 0) {
    throw new Error(`Environment variable ${key} is not defined`);
  }
  return value;
}

export function formatDate(d: Date | string | number): string {
  const date = d instanceof Date ? d : new Date(d);
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date input');
  }
  return date.toISOString();
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  
  const segments: string[] = [];
  for (let i = 0; i < 4; i++) {
    segments.push(Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0'));
  }
  return `${segments[0]}${segments[1]}-${segments[2]}-${segments[3]}-${Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0')}-${Date.now().toString(16).slice(-8)}${Math.floor(Math.random() * 0x100).toString(16).padStart(2, '0')}`;
}