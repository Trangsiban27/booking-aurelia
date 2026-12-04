type RequestOptions = {
  signal?: AbortSignal;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  data: {
    user: {
      id: string | number;
      fullName: string;
      email: string;
      role: string;
    };
    accessToken: string;
  };
};

export type RefreshTokenResponse = {
  data: {
    accessToken: string;
  };
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const endpoints = {
  login: "/api/v1/auth/login",
  register: "/api/v1/auth/register",
  refreshToken: "/api/v1/auth/refresh-token",
  logout: "/api/v1/auth/logout",
} as const;

let refreshTokenRequest: Promise<RefreshTokenResponse> | null = null;

function getApiUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(path.replace(/^\/+/, ""), normalizedBaseUrl).toString();
}

async function request<TResponse>(
  path: string,
  init: RequestInit = {}
): Promise<TResponse> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(getApiUrl(path), {
    ...init,
    headers,
    credentials: init.credentials ?? "include",
    cache: "no-store",
  });

  const responseText = await response.text();
  let body: unknown;

  if (responseText) {
    try {
      body = JSON.parse(responseText);
    } catch {
      body = responseText;
    }
  }

  if (!response.ok) {
    const message =
      typeof body === "object" && body !== null && "message" in body &&
      typeof body.message === "string"
        ? body.message
        : `Request failed with status ${response.status}.`;

    throw new ApiError(message, response.status, body);
  }

  return body as TResponse;
}

/** Centralized authentication API calls. Adjust endpoint paths to match the backend. */
export const authService = {
  login<TResponse = unknown>(
    payload: LoginPayload,
    options?: RequestOptions
  ): Promise<TResponse> {
    return request<TResponse>(endpoints.login, {
      method: "POST",
      body: JSON.stringify(payload),
      signal: options?.signal,
    });
  },

  refreshToken(): Promise<RefreshTokenResponse> {
    refreshTokenRequest ??= request<RefreshTokenResponse>(endpoints.refreshToken, {
      method: "GET",
    }).finally(() => {
      refreshTokenRequest = null;
    });

    return refreshTokenRequest;
  },

  register<TResponse = unknown>(
    payload: RegisterPayload,
    options?: RequestOptions
  ): Promise<TResponse> {
    return request<TResponse>(endpoints.register, {
      method: "POST",
      body: JSON.stringify(payload),
      signal: options?.signal,
    });
  },

  logout<TResponse = unknown>(options?: RequestOptions): Promise<TResponse> {
    return request<TResponse>(endpoints.logout, {
      method: "POST",
      signal: options?.signal,
    });
  },
};
