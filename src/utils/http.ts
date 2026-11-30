import { IncomingMessage, ServerResponse } from 'http';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  count?: number;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
}

export function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: ApiSuccessResponse<unknown> | ApiErrorResponse,
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

export function sendSuccess<T>(res: ServerResponse, data: T, statusCode = 200): void {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(Array.isArray(data) ? { count: data.length } : {}),
  };
  sendJson(res, statusCode, payload);
}

export function sendError(res: ServerResponse, statusCode: number, message: string): void {
  sendJson(res, statusCode, { success: false, message });
}

/**
 * Lê e faz o parse do corpo da requisição (útil para POST/PUT futuros).
 * Mantido aqui para deixar a base pronta para expansão do CRUD.
 */
export function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}
