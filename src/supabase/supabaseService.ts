import { Category, CategoryCode, City, CityPreview } from "../data/types";
import { supabase } from "./supabase";
import { supabaseAdapter } from "./supabaseAdapter";

export const storageUrl = process.env.EXPO_PUBLIC_SUPABASE_STORAGE_URL;

export type CityFilters = {
  name?: string;
  categoryId?: string | null;
};

async function findAll(filters: CityFilters): Promise<CityPreview[]> {
  try {
    const fields = "id, name, country, cover_image";

    let cities;

    if (filters.categoryId) {
      const { data } = await supabase
        .from("cities_with_categories")
        .select(fields)
        .eq("category_id", filters.categoryId)
        .ilike("name", `%${filters.name}%`);

      cities = data;
    } else {
      const { data } = await supabase
        .from("cities")
        .select(fields)
        .ilike("name", `%${filters.name}%`);

      cities = data;
    }

    if (!cities) {
      throw new Error("No data found");
    }

    return cities.map(supabaseAdapter.toCityPreview);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function listCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, description, code");

  if (error) {
    console.error(error);
    throw error;
  }

  return data.map(
    (row) =>
      ({
        id: row.id,
        name: row.name,
        description: row.description,
        code: row.code as CategoryCode,
      } as Category)
  );
}

async function findById(id: string): Promise<City> {
  const { data, error } = await supabase
    .from("cities_with_full_info")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw error;
  }

  return supabaseAdapter.toCity(data);
}

async function getRelatedCities(cityId: string): Promise<CityPreview[]> {
  const { data } = await supabase
    .from("related_cities")
    .select("*")
    .eq("source_city_id", cityId)
    .throwOnError();

  return data.map(supabaseAdapter.toCityPreview);
}

export const supabaseService = {
  findAll,
  listCategories,
  findById,
  getRelatedCities,
};
