import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  useLogin as useGeneratedLogin, 
  useGetReadings as useGeneratedGetReadings,
  useRegister as useGeneratedRegister 
} from "@workspace/api-client-react";
import { getAuthHeaders, setAuth, clearAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export function usePhantomLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  return useGeneratedLogin({
    mutation: {
      onSuccess: (data) => {
        setAuth(data.token, data.username);
        toast({
          title: "Login Successful",
          description: `Welcome back, ${data.username}.`,
        });
        setLocation("/dashboard");
      },
      onError: (error: any) => {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error?.message || "Invalid credentials. Please try again.",
        });
      }
    }
  });
}

export function usePhantomRegister() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  return useGeneratedRegister({
    mutation: {
      onSuccess: (data) => {
        setAuth(data.token, data.username);
        toast({
          title: "Account Created",
          description: `Welcome, ${data.username}.`,
        });
        setLocation("/dashboard");
      },
      onError: (error: any) => {
        toast({
          variant: "destructive",
          title: "Registration Failed",
          description: error?.message || "An error occurred during registration.",
        });
      }
    }
  });
}

export function usePhantomReadings() {
  const [, setLocation] = useLocation();
  
  return useGeneratedGetReadings({
    query: {
      refetchInterval: 3000,
      refetchIntervalInBackground: true,
      retry: (failureCount, error: any) => {
        if (error?.status === 401) {
          clearAuth();
          setLocation("/login");
          return false;
        }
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
    queryClient.clear();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    setLocation("/");
  };
}
