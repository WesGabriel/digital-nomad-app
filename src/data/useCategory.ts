import { supabaseService } from "../supabase/supabaseService";
import { useFetchData } from "./useFetchData";

export function useCategory() {
  return useFetchData(() => supabaseService.listCategories());
}
