import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePhantomRegister } from "@/hooks/use-phantom-api";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const signupSchema = z.object({
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function Signup() {
  const { mutate: registerUser, isPending, isError, error } = usePhantomRegister();
  
  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupForm) => {
    registerUser({ data });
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
              <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">Create Account</h1>
              <p className="text-sm text-muted-foreground mt-1">Join Phantom to monitor your supply</p>
            </div>

            {isError && (
              <div className="mb-6 p-3.5 bg-red-50 text-red-600 rounded-xl text-sm text-center border border-red-100 font-medium">
                {(error as any)?.message || "Registration failed. Please try again."}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-foreground">Username</label>
                <input
                  {...register("username")}
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder="Choose a username"
                />
                {errors.username && <p className="text-red-500 text-xs mt-1 font-medium">{errors.username.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-foreground">Email</label>
                <input
                  {...register("email")}
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder="hello@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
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
                {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign Up"}
              </button>
            </form>

            <div className="mt-8 text-center border-t border-slate-100 pt-6">
              <p className="text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Login</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
