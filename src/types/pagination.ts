// Parâmetros da paginação
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

// Resultado da paginação
export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// Normalização dos parâmetros de paginação
export function normalizePaginationParams(params: PaginationParams): Required<PaginationParams> {
  const page = Math.max(1, params.page || 1);
   const limit = Math.min(100, Math.max(1, params.limit || 10)); // Máximo 100 itens por página
  const sortBy = params.sortBy || 'created_at';
  const sortOrder = params.sortOrder === 'desc' ? 'desc' : 'asc';
  const search = params.search || '';

  return { page, limit, sortBy, sortOrder, search };
}