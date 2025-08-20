import { AxiosResponse } from "axios";
import { ProductHistory } from "./types";
import { baseAxios } from "@/utils/baseAxios";

export const getHistory = async (
  search: string = ""
): Promise<ProductHistory[]> => {
  try {
    const response: AxiosResponse<{
      message: string;
      data: {
        data: ProductHistory[];
      };
    }> = await baseAxios.get("/top-up/mobile-legends/track", {
      params: {
        search,
      },
    });

    const histories: ProductHistory[] = response.data.data.data;

    const historyTransaction: ProductHistory[] = histories.map((history) => ({
      id: history.id,
      invoice_number: history.invoice_number,
      phone_number: history.phone_number,
      price: history.price,
      payment_status: history.payment_status,
      payment_method: history.payment_method,
      payment_information: history.payment_information,
      product: history.product,
      product_name: history.product_name,
      nickname: history.nickname,
      game_id: history.game_id,
      total: history.total,
      voucher: history.voucher,
      created_at: history.created_at,
      expired_at: history.expired_at,
    }));

    return historyTransaction;
  } catch (error) {
    console.log("🚀 ~ error:", error);
    throw new Error("Failed to fetch data");
  }
};

export const getRiwayat = async (
  search: string = ""
): Promise<ProductHistory> => {
  try {
    const response: AxiosResponse<{
      message: string;
      data: {
        data: ProductHistory;
      };
    }> = await baseAxios.get("/top-up/mobile-legends/track", {
      params: {
        search,
      },
    });
    console.log("🚀 ~ getRiwayat ~ response:", response);

    return response.data.data.data;
  } catch (error) {
    console.log("🚀 ~ error:", error);
    throw new Error("Failed to fetch data");
  }
};
