import {
  Category,
  CategoryCode,
  City,
  CityPreview,
  TouristAttraction,
} from "../data/types";
import { storageUrl } from "./supabaseService";
import { Database } from "./types";

type CityWithFullInfo =
  Database["public"]["Views"]["cities_with_full_info"]["Row"];

type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];

type TouristAttractionRow =
  Database["public"]["Tables"]["tourist_attractions"]["Row"];

type CityPreviewRow = {
  id: string;
  name: string;
  country: string;
  cover_image: string;
};

function toCity(row: CityWithFullInfo): City {
  const categories = row.categories as CategoryRow[];
  const touristAttractions = row.tourist_attractions as TouristAttractionRow[];

  return {
    id: row.id as string,
    name: row.name as string,
    country: row.country as string,
    coverImage: `${storageUrl}/${row.cover_image}`,
    description: row.description as string,
    location: {
      latitude: row.latitude as number,
      longitude: row.longitude as number,
    },
    categories: categories.map(toCategory),
    touristAttractions: touristAttractions.map(toTouristAttraction),
    //  relatedCitiesIds: row.related_cities_ids as string[],
  };
}

function toCityPreview(row: CityPreviewRow): CityPreview {
  return {
    id: row.id as string,
    name: row.name as string,
    country: row.country as string,
    coverImage: `${storageUrl}/${row.cover_image as string}`,
  } as CityPreview;
}

function toTouristAttraction(row: TouristAttractionRow): TouristAttraction {
  return {
    id: row.id as string,
    name: row.name as string,
    description: row.description as string,
    cityId: row.city_id as string,
  };
}

function toCategory(row: CategoryRow): Category {
  if (!row) {
    return null as unknown as Category;
  }

  return {
    id: row.id as string,
    name: row.name as string,
    description: row.description as string,
    code: row.code as CategoryCode,
  };
}

export const supabaseAdapter = {
  toCity,
  toCategory,
  toTouristAttraction,
  toCityPreview,
};
