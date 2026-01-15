"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "@/features/auth";
import { setCredentials } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Eye, EyeOff, Mail, Lock } from "lucide-react";

/**
 * Zod Schema untuk validasi form login
 * - Email harus valid format
 * - Password minimal 6 karakter
 * - Password konfirmasi wajib sama dengan password (hanya UI, tidak dikirim ke API)
 */
const loginSchema = z
  .object({
    email: z.string().email("Email tidak valid"),
    password: z.string().min(6, "Password minimal 6 karakter"),
    passwordConfirm: z.string().min(6, "Konfirmasi minimal 6 karakter"),
  })
  .refine((v) => v.password === v.passwordConfirm, {
    message: "Konfirmasi password tidak sama",
    path: ["passwordConfirm"],
  });
const getRoleNames = (user) => {
  const raw = user?.roles ?? [];
  if (Array.isArray(raw))
    return raw.map((r) => String(r?.name || "").toLowerCase());
  // kalau backend lama kirim object {}, coba ambil values-nya
  return Object.values(raw).map((r) =>
    String(r?.name || r || "").toLowerCase()
  );
};
export const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading, error, isError }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const [showPw, setShowPw] = React.useState(false);
  const [showPw2, setShowPw2] = React.useState(false);

  const onSubmit = async (form) => {
    try {
      const result = await login({
        email: form.email,
        password: form.password,
      }).unwrap();
      dispatch(
        setCredentials({
          user: result.user,
          token: result.token, // access_token
          tokenType: result.tokenType,
          abilities: result.abilities,
        })
      );
      const roleNames = getRoleNames(result.user);
      const canAccessDashboard = roleNames.some(
        (r) => r === "admin" || r === "staff"
      );

      // ✅ redirect sesuai role
      navigate(canAccessDashboard ? "/dashboard" : "/");
    } catch (err) {
      const backendErrors = err?.data?.errors || {};
      Object.entries(backendErrors).forEach(([field, msgs]) => {
        if (Array.isArray(msgs) && msgs.length > 0) {
          setError(field, { type: "server", message: String(msgs[0]) });
        }
      });
    }
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4">
      {/* dekorasi bg modern */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        key={String(isError)}
        className="w-full max-w-md"
      >
        <motion.div
          animate={isError ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="w-full overflow-hidden border border-black/5 bg-white/70 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <CardHeader className="space-y-1">
              <CardTitle className="text-center text-2xl font-semibold tracking-tight">
                Selamat Datang 👋
              </CardTitle>
              <p className="text-center text-sm text-muted-foreground">
                Masuk untuk melanjutkan ke dashboard
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                      <Mail className="h-4 w-4" />
                    </span>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      className="pl-9"
                    />
                  </div>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {errors.email && (
                      <motion.p
                        key="email-err"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-xs text-red-600"
                      >
                        {errors.email.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                      <Lock className="h-4 w-4" />
                    </span>
                    <Input
                      id="password"
                      type={showPw ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      {...register("password")}
                      className="pl-9 pr-9"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      className="absolute inset-y-0 right-2 inline-flex items-center rounded-md p-2 text-muted-foreground hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                      aria-label={
                        showPw ? "Sembunyikan password" : "Tampilkan password"
                      }
                    >
                      {showPw ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {errors.password && (
                      <motion.p
                        key="password-err"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-xs text-red-600"
                      >
                        {errors.password.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Konfirmasi Password (hanya UI) */}
                <div className="space-y-1.5">
                  <Label htmlFor="passwordConfirm">Konfirmasi Password</Label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                      <Lock className="h-4 w-4" />
                    </span>
                    <Input
                      id="passwordConfirm"
                      type={showPw2 ? "text" : "password"}
                      autoComplete="off"
                      placeholder="••••••••"
                      {...register("passwordConfirm")}
                      className="pl-9 pr-9"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw2((v) => !v)}
                      className="absolute inset-y-0 right-2 inline-flex items-center rounded-md p-2 text-muted-foreground hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                      aria-label={
                        showPw2 ? "Sembunyikan password" : "Tampilkan password"
                      }
                    >
                      {showPw2 ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {errors.passwordConfirm && (
                      <motion.p
                        key="passwordConfirm-err"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-xs text-red-600"
                      >
                        {errors.passwordConfirm.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Global error dari backend */}
                <AnimatePresence>
                  {isError && error?.data?.message && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                      role="alert"
                      aria-live="polite"
                    >
                      {String(error.data.message)}
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    "Masuk"
                  )}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Belum punya akun?{" "}
                  <a
                    href="/register"
                    className="font-medium text-primary hover:underline"
                  >
                    Daftar
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};
