import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getGetCartQueryOptions,
  getAddToCartMutationOptions,
  getUpdateCartItemMutationOptions,
  getRemoveFromCartMutationOptions,
  getClearCartMutationOptions
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export function useCart() {
  const options = getGetCartQueryOptions({
    request: { headers: getAuthHeaders() }
  });
  
  return useQuery({
    ...options,
    enabled: !!getAuthHeaders().Authorization, // Only fetch if logged in
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const options = getAddToCartMutationOptions({
    request: { headers: getAuthHeaders() }
  });

  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: "Item has been added to your shopping cart.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to add item",
        description: error.message || "Please log in to add items to your cart.",
        variant: "destructive"
      });
    }
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();
  const options = getUpdateCartItemMutationOptions({
    request: { headers: getAuthHeaders() }
  });

  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const options = getRemoveFromCartMutationOptions({
    request: { headers: getAuthHeaders() }
  });

  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({ title: "Item removed" });
    }
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();
  const options = getClearCartMutationOptions({
    request: { headers: getAuthHeaders() }
  });

  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });
}
