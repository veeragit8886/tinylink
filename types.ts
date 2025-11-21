export interface Link {
  shortCode: string;
  originalUrl: string;
  totalClicks: number;
  lastClickedAt: string | null; // ISO Date string
  createdAt: string; // ISO Date string
}

export interface CreateLinkRequest {
  originalUrl: string;
  customCode?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export enum SortField {
  DATE = 'createdAt',
  CLICKS = 'totalClicks',
  CODE = 'shortCode'
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc'
}