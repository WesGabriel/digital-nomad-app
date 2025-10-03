import { useEffect, useState } from "react";
import { supabaseService } from "../supabase/supabaseService";
import { CityPreview } from "./types";

type CityFilter = {
  name?: string;
  categoryId?: string | null;
};

type UseCitiesReturn = {
  cities?: CityPreview[];
  isLoading: boolean;
  error: Error | null;
};

export function useCities({ name, categoryId }: CityFilter): UseCitiesReturn {
  const [cities, setCities] = useState<CityPreview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  async function fetchCities() {
    try {
      setIsLoading(true);
      const cities = await supabaseService.findAll();
      setCities(cities);
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchCities();
  }, []);

  return { cities, isLoading, error };
}

// let cityPreviewList = [...cities];

//   if (name) {
//     cityPreviewList = cityPreviewList.filter((city) => {
//       return city.name.toLowerCase().includes(name.toLowerCase());
//     });
//   }

//   if (categoryId) {
//     cityPreviewList = cityPreviewList.filter((city) => {
//       return city.categories.some((category) => category.id === categoryId);
//     });
//   }
