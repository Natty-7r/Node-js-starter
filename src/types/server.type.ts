export interface HealthResponse {
  status: string;
  timestamp: string;
  uptime: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
