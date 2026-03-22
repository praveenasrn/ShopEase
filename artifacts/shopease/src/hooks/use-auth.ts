import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { 
  getGetMeQueryOptions, 
  getLoginUserMutationOptions, 
  getRegisterUserMutationOptions 
} from "@workspace/api-client-react";
import { getAuthHeaders, setToken, clearToken } from "@/lib/auth";

export function useAuth() {
  const queryClient = useQueryClient();
  const meOptions = getGetMeQueryOptions({ request: { headers: getAuthHeaders() } });

  const { data: user, isLoading, error } = useQuery({
    ...meOptions,
    retry: false,
    enabled: !!getAuthHeaders().Authorization,
  });

  const loginMutation = useMutation({
    ...getLoginUserMutationOptions(),
    onSuccess: (data) => {
      setToken(data.token);
      queryClient.setQueryData(meOptions.queryKey, data.user);
      queryClient.invalidateQueries({ queryKey: meOptions.queryKey });
    },
  });

  const registerMutation = useMutation({
    ...getRegisterUserMutationOptions(),
    onSuccess: (data) => {
      setToken(data.token);
      queryClient.setQueryData(meOptions.queryKey, data.user);
      queryClient.invalidateQueries({ queryKey: meOptions.queryKey });
    },
  });

  const logout = () => {
    clearToken();
    queryClient.setQueryData(meOptions.queryKey, null);
    queryClient.clear(); // Clear all cached data on logout for security
    window.location.href = "/login";
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout,
    error,
  };
}
