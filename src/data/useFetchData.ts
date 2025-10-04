import { useEffect, useState } from "react";

type UseFetchDataReturn<T> = {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
};

export function useFetchData<T>(
  fecthData: () => Promise<T>,
  dependencies: React.DependencyList = []
): UseFetchDataReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  async function fetchData() {
    try {
      setIsLoading(true);
      const data = await fecthData();
      setData(data);
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { data, isLoading, error };
}
