import { useState, useCallback } from 'react';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends ApiState<T> {
  execute: (...args: any[]) => Promise<void>;
  reset: () => void;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<T>,
  initialData: T | null = null
): UseApiReturn<T> {
  const [state, setState] = useState<ApiState<T>>({
    data: initialData,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await apiFunction(...args);
        setState(prev => ({ ...prev, data: result, loading: false }));
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      }
    },
    [apiFunction]
  );

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
    });
  }, [initialData]);

  return {
    ...state,
    execute,
    reset,
  };
}

// Hook spécialisé pour les listes avec pagination
export function useApiList<T>(
  apiFunction: (page?: number, limit?: number) => Promise<T[]>,
  initialData: T[] = []
): UseApiReturn<T[]> & {
  loadMore: () => Promise<void>;
  hasMore: boolean;
  page: number;
} {
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [allData, setAllData] = useState<T[]>(initialData);

  const execute = useCallback(
    async (pageNum: number = 1, limit: number = 10) => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await apiFunction(pageNum, limit);
        
        if (pageNum === 1) {
          setAllData(result);
        } else {
          setAllData(prev => [...prev, ...result]);
        }
        
        setHasMore(result.length === limit);
        setPage(pageNum);
        setState(prev => ({ ...prev, data: allData, loading: false }));
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      }
    },
    [apiFunction, allData]
  );

  const loadMore = useCallback(async () => {
    if (hasMore && !state.loading) {
      await execute(page + 1);
    }
  }, [hasMore, state.loading, page, execute]);

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
    });
    setAllData(initialData);
    setPage(1);
    setHasMore(true);
  }, [initialData]);

  const [state, setState] = useState<ApiState<T[]>>({
    data: initialData,
    loading: false,
    error: null,
  });

  return {
    ...state,
    execute,
    reset,
    loadMore,
    hasMore,
    page,
  };
}

// Hook pour les opérations CRUD
export function useApiCrud<T, CreateData = Partial<T>, UpdateData = Partial<T>>(
  apiFunctions: {
    create?: (data: CreateData) => Promise<T>;
    update?: (id: number, data: UpdateData) => Promise<T>;
    delete?: (id: number) => Promise<void>;
    getById?: (id: number) => Promise<T>;
  }
) {
  const [state, setState] = useState<ApiState<T | null>>({
    data: null,
    loading: false,
    error: null,
  });

  const create = useCallback(
    async (data: CreateData) => {
      if (!apiFunctions.create) return;
      
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await apiFunctions.create(data);
        setState(prev => ({ ...prev, data: result, loading: false }));
        return result;
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
        throw error;
      }
    },
    [apiFunctions.create]
  );

  const update = useCallback(
    async (id: number, data: UpdateData) => {
      if (!apiFunctions.update) return;
      
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await apiFunctions.update(id, data);
        setState(prev => ({ ...prev, data: result, loading: false }));
        return result;
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
        throw error;
      }
    },
    [apiFunctions.update]
  );

  const remove = useCallback(
    async (id: number) => {
      if (!apiFunctions.delete) return;
      
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        await apiFunctions.delete(id);
        setState(prev => ({ ...prev, data: null, loading: false }));
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
        throw error;
      }
    },
    [apiFunctions.delete]
  );

  const getById = useCallback(
    async (id: number) => {
      if (!apiFunctions.getById) return;
      
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await apiFunctions.getById(id);
        setState(prev => ({ ...prev, data: result, loading: false }));
        return result;
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'Une erreur est survenue';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
        throw error;
      }
    },
    [apiFunctions.getById]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    create,
    update,
    remove,
    getById,
    reset,
  };
}
