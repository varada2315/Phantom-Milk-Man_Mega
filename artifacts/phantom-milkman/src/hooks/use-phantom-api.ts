import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLogin as useGeneratedLogin, useGetReadings as useGeneratedGetReadings } from "@workspace/api-client-react";
import { getAuthHeaders, setAuth, clearAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

// Wrapper for login to handle local storage and routing
export function usePhantomLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  return useGeneratedLogin({
    mutation: {
      onSuccess: (data) => {
        setAuth(data.token, data.username);
        toast({
          title: "Access Granted",
          description: `Welcome back, ${data.username}.`,
        });
        setLocation("/dashboard");
      },
      onError: (error: any) => {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: error?.message || "Invalid credentials. Please try again.",
        });
      }
    }
  });
}

// Wrapper for readings to handle auth headers and auto-refresh
export function usePhantomReadings() {
  const [, setLocation] = useLocation();
  
  return useGeneratedGetReadings({
    query: {
      // Auto-refresh every 3 seconds
      refetchInterval: 3000,
      refetchIntervalInBackground: true,
      retry: (failureCount, error: any) => {
        // Stop retrying on auth errors
        if (error?.status === 401) return false;
        return failureCount < 3;
      }
    },
    request: {
      headers: getAuthHeaders() as HeadersInit
    }
  });
}

export function useLogout() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return () => {
    clearAuth();
    queryClient.clear(); // Clear all cached queries
    toast({
      title: "Logged Out",
      description: "You have been securely logged out.",
    });
    setLocation("/");
  };
}
