import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePhantomLogin } from "@/hooks/use-phantom-api";
import { Loader2, Lock, User, Hexagon } from "lucide-react";
import { motion } from "framer-motion";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const { mutate: login, isPending } = usePhantomLogin();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    login({ data });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/login-bg.png`}
          alt="Abstract dark fluid background"
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="glass-panel p-8 sm:p-10 rounded-3xl">
          
          <div className="flex flex-col items-center text-center mb-8">
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
              <div className="relative w-full h-full bg-secondary/80 border border-primary/30 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <img 
                  src={`${import.meta.env.BASE_URL}images/phantom-logo.png`}
                  alt="Logo"
                  className="w-8 h-8"
                />
              </div>
            </div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Phantom</h1>
            <p className="text-muted-foreground mt-2 font-medium tracking-wide uppercase text-sm">Sensory Uplink Protocol</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">
                Operator ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  {...register("username")}
                  type="text"
                  placeholder="admin"
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-muted-foreground/50"
                  autoComplete="username"
                />
              </div>
              {errors.username && (
                <p className="text-destructive text-sm mt-1 ml-1">{errors.username.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">
                Access Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  {...register("password")}
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-muted-foreground/50"
                  autoComplete="current-password"
                />
              </div>
              {errors.password && (
                <p className="text-destructive text-sm mt-1 ml-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full relative group mt-8"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500 group-hover:duration-200" />
              <div className="relative flex items-center justify-center gap-2 bg-card border border-white/10 text-white font-semibold py-3.5 px-4 rounded-xl group-hover:bg-card/80 transition-all">
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span>Establishing Link...</span>
                  </>
                ) : (
                  <>
                    <Hexagon className="w-5 h-5 text-primary" />
                    <span>Initialize Uplink</span>
                  </>
                )}
              </div>
            </button>
          </form>
          
        </div>
      </motion.div>
    </div>
  );
}
