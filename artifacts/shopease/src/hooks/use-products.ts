import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  getGetProductsQueryOptions,
  getGetProductQueryOptions,
  getCreateProductMutationOptions,
  getUpdateProductMutationOptions,
  getDeleteProductMutationOptions,
  type GetProductsParams
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";

export function useProducts(params?: GetProductsParams) {
  const options = getGetProductsQueryOptions(params);
  return useQuery(options);
}

export function useProduct(id: string) {
  const options = getGetProductQueryOptions(id);
  return useQuery({
    ...options,
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  const options = getCreateProductMutationOptions({
    request: { headers: getAuthHeaders() }
  });
  
  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    }
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  const options = getUpdateProductMutationOptions({
    request: { headers: getAuthHeaders() }
  });
  
  return useMutation({
    ...options,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: [`/api/products/${variables.id}`] });
    }
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const options = getDeleteProductMutationOptions({
    request: { headers: getAuthHeaders() }
  });
  
  return useMutation({
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    }
  });
}
