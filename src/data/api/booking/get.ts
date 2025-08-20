import { BookingData, BookingList } from "@/data/types/booking";
import { baseAxios } from "@/utils/baseAxios";
import axios, { AxiosResponse } from "axios";

export const getAvailability = async (
  rentalUnitId: number,
  date: string
): Promise<BookingList[]> => {
  try {
    const response: AxiosResponse<{
      message: string;
      data: BookingList[];
    }> = await baseAxios.get(
      `/banner?rental_unit_id=${rentalUnitId}&data=${date}`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return response.data.data;
  } catch (error) {
    console.error("🚀 ~ error fetching data ~ error:", error);
    throw new Error("Failed to fetch data");
  }
};

export const checkAvailability = async (
  rentalUnitId: number,
  date: string,
  start_time: string,
  end_time: string
): Promise<BookingData> => {
  try {
    const response: AxiosResponse<{
      message: string;
      data: BookingData;
    }> = await baseAxios.get(
      `/banner?rental_unit_id=${rentalUnitId}&data=${date}&start_time=${start_time}&end_time=${end_time}`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return response.data.data;
  } catch (error) {
    console.error("🚀 ~ error fetching data ~ error:", error);
    throw new Error("Failed to fetch data");
  }
};
