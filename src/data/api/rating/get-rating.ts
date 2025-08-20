import { AxiosResponse } from "axios";
import { ProductRating } from "./types";
import { baseAxios } from "@/utils/baseAxios";

export const getRating = async (): Promise<ProductRating[]> => {
  try {
    const response: AxiosResponse<{
      message: string;
      data: {
        data: ProductRating[];
      };
    }> = await baseAxios.get("/rating");

    const ratings: ProductRating[] = response.data.data.data;

    const ratingLists: ProductRating[] = ratings.map((rating) => ({
      service_id: rating.service_id,
      id: rating.id,
      description: rating.description,
      phone: rating.phone,
      product: rating.product,
      rating: rating.rating,
      service: rating.service,
      updated_at: rating.updated_at,
      created_at: rating.created_at,
    }));

    return ratingLists;
  } catch (error) {
    console.error("🚀 ~ getRating ~ error:", error);
    throw new Error("Failed to fetch data");
  }
};
