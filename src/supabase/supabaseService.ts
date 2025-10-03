import { CityPreview } from "../data/types";
import { supabase } from "./supabase";

const storageUrl = process.env.EXPO_PUBLIC_SUPABASE_STORAGE_URL;

async function findAll(): Promise<CityPreview[]> {
  try {
    const { data } = await supabase.from("cities").select("*");

    console.log(data);

    if (!data) {
      throw new Error("No data found");
    }

    return data?.map((row) => ({
      id: row.id,
      name: row.name,
      country: row.country,
      coverImage: `${storageUrl}/${row.cover_image}`,
    }));
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export const supabaseService = {
  findAll,
};
