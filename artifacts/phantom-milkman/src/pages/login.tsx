import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePhantomLogin } from "@/hooks/use-phantom-api";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const { mutate: login, isPending, isError, error } = usePhantomLogin();
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    login({ data });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="px-6 py-4 flex items-center border-b border-slate-100 bg-white">
        <Link href="/" className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/phantom-logo.png`} alt="Phantom Logo" className="w-8 h-8 rounded-lg" />
          <span className="font-display font-bold text-xl tracking-tight">Phantom</span>
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[400px]"
        >
          <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
            <div className="flex flex-col items-center mb-8 text-center">
              <img src={`${import.meta.env.BASE_URL}images/phantom-logo.png`} alt="Logo" className="w-14 h-14 mb-4 rounded-2xl shadow-sm border border-slate-100" />
              <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">Welcome Back</h1>
              <p className="text-sm text-muted-foreground mt-1">Sign in to access your telemetry dashboard</p>
            </div>

            {isError && (
              <div className="mb-6 p-3.5 bg-red-50 text-red-600 rounded-xl text-sm text-center border border-red-100 font-medium">
                {(error as any)?.message || "Invalid credentials. Please try again."}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-foreground">Username</label>
                <input
                  {...register("username")}
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder="Enter your username"
                />
                {errors.username && <p className="text-red-500 text-xs mt-1 font-medium">{errors.username.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-foreground">Password</label>
                <input
                  {...register("password")}
                  type="password"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-foreground text-background py-3.5 rounded-xl font-medium hover:bg-foreground/90 transition-all flex items-center justify-center gap-2 mt-4 shadow-md"
              >
                {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Login"}
              </button>
            </form>

            <div className="mt-8 text-center border-t border-slate-100 pt-6">
              <p className="text-sm text-muted-foreground">
                New here? <Link href="/signup" className="text-primary font-semibold hover:underline">Sign Up</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
