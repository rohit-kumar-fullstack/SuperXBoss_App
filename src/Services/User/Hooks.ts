import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { userUpdate } from "./apis";
import { CustomerUpdateInput, loginApiPayload } from "./types";
export const useCustomerUpdate = () => {
  return useMutation({
    mutationFn: (payload: any) => userUpdate(payload),
  });
};
