import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getGetOrdersQueryOptions,
  getGetOrderQueryOptions,
  getCreateOrderMutationOptions
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";
import { useClearCart } from "./use-cart";

export function useOrders() {
  const options = getGetOrdersQueryOptions({
    request: { headers: getAuthHeaders() }
  });
  
  return useQuery({
    ...options,
    enabled: !!getAuthHeaders().Authorization,
  });
}

export function useOrder(id: string) {
  const options = getGetOrderQueryOptions(id, {
    request: { headers: getAuthHeaders() }
  });
  
  return useQuery({
    ...options,
    enabled: !!id && !!getAuthHeaders().Authorization,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const clearCart = useClearCart();
  const options = getCreateOrderMutationOptions({
    request: { headers: getAuthHeaders() }
  });

  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      // Clean up cart after successful order
      clearCart.mutate();
    }
  });
}
