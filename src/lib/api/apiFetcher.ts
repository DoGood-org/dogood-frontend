// import api from '@/lib/api';
import { AxiosError } from 'axios';
import { HTTP_METHOD } from 'next/dist/server/web/http';
import * as Sentry from '@sentry/nextjs';
import { getApiInstance } from './getApiInstanse';
import { sanitizeApiEndpoint } from './sanitizeApiEndpoint';

export interface ApiResponse<T> {
  data: T;
  status: number;
  statusText: string;
}

interface ErrorResponse {
  message: string;
  code?: string;
  details?: any;
  statusCode?: number;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface FetchFromApiOptions<
  D = unknown,
  P extends Record<string, unknown> = Record<string, unknown>,
> {
  method?: HTTP_METHOD;
  data?: D;
  params?: P;
  headers?: Record<string, string>;
  auth?: boolean;
}

export type FetchSuccess<T> = {
  ok: true;
  data: T;
};

export type FetchFail = {
  ok: false;
  errorMessage: string;
  status?: number;
  code?: string;
  details?: any;
};

export type FetchResult<T> = FetchSuccess<T> | FetchFail;

interface CaptureApiErrorOptions {
  endpoint: string;
  method: HTTP_METHOD;
  auth: boolean;
  status?: number;
  code?: string;
  errorType: 'axios' | 'javascript' | 'unknown';
}

// Helper function for Sentry error reporting
const captureApiError = ({
  endpoint,
  method,
  auth,
  status,
  code,
  errorType,
}: CaptureApiErrorOptions): void => {
  try {
    Sentry.withScope((scope) => {
      scope.setTag('scope', 'fetchFromApi');
      scope.setTag('method', method);
      scope.setTag('auth', String(auth));
      scope.setTag('error.type', errorType);

      scope.setTag('api.endpoint', sanitizeApiEndpoint(endpoint));

      if (status !== undefined) {
        scope.setTag('http.status_code', String(status));
      }

      if (code && /^[a-zA-Z0-9_.-]{1,64}$/.test(code)) {
        scope.setTag('api.error_code', code);
      }

      Sentry.captureException(new Error('API request failed'));
    });
  } catch {
    // Sentry reporting must not interrupt API error handling
  }
};

// Main API function
export const fetchFromApi = async <T>(
  endpoint: string,
  options: FetchFromApiOptions = {}
): Promise<FetchResult<T>> => {
  const {
    method = 'GET',
    data,
    params = {},
    headers = {},
    auth = false,
  } = options;
  console.log('OUTGOING HEADERS:', headers);
  console.log('AUTH:', auth);

  try {
    const instance = getApiInstance(auth);
    const response = await instance.request({
      url: endpoint,
      method,
      data,
      params,
      headers: {
        ...(data instanceof FormData
          ? {}
          : { 'Content-Type': 'application/json' }),
        ...headers,
      },
    });

    return {
      ok: true,
      data: response.data as T,
    };
  } catch (error: unknown) {
    let errorMessage = 'An unexpected error occurred';
    let status: number | undefined;
    let code: string | undefined;
    let details: any;

    if (error instanceof AxiosError) {
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorData = axiosError.response?.data;

      status = axiosError.response?.status;
      code = errorData?.code;
      details = errorData?.details;
      errorMessage =
        errorData?.message ||
        axiosError.message ||
        'An unexpected error occurred';

      captureApiError({
        endpoint,
        method,
        auth,
        status,
        code,
        errorType: 'axios',
      });
    } else if (error instanceof Error) {
      errorMessage = error.message;

      captureApiError({
        endpoint,
        method,
        auth,
        errorType: 'javascript',
      });
    } else {
      errorMessage = 'Network error. Please check your Internet connection.';

      captureApiError({
        endpoint,
        method,
        auth,
        errorType: 'unknown',
      });
    }
    return {
      ok: false,
      errorMessage,
      status,
      code,
      details,
    };
  }
};
