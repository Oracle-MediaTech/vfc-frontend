"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { authService } from "@/services/authService";
import type { RegisterPayload } from "@/types/auth";
import type { ChurchStatus, Gender, MembershipType } from "@/types/user";
import { VisionMark } from "../_components/BrandMark";
import { VisionNavbar } from "../_components/VisionNavbar";
import { VisionFooter } from "../_components/VisionFooter";

const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(10, "Enter a valid phone number"),
  gender: z.enum(["MALE", "FEMALE"], { required_error: "Select your gender" }),
  churchStatus: z.enum(["FIRST_TIMER", "VISITOR", "MEMBER"]),
  membershipType: z.enum(["NON_WORKER", "WORKER"]),
  address: z.string().min(5, "Please enter your address or church location"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function VisionRegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      gender: "MALE",
      churchStatus: "MEMBER",
      membershipType: "NON_WORKER",
      address: "",
      password: "",
    },
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const plan = new URLSearchParams(window.location.search).get("plan");
      if (plan) setSelectedPlan(plan);
    }
  }, []);

  async function onSubmit(values: RegisterFormValues) {
    setIsSubmitting(true);
    setSuccessMsg(null);
    try {
      const payload: RegisterPayload = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phoneNumber: values.phoneNumber,
        gender: values.gender as Gender,
        churchStatus: values.churchStatus as ChurchStatus,
        membershipType: values.membershipType as MembershipType,
        address: values.address,
        password: values.password,
      };
      await authService.register(payload);
      setSuccessMsg("Account created! Redirecting to your dashboard...");
      setTimeout(() => router.push("/dashboard"), 1000);
    } catch {
      // Error toast which is supposed handled by handleApiCall
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors">
      <VisionNavbar />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1.02fr_1.15fr] overflow-x-hidden">
        {/* RIGHT PANEL REGISTRATION FORM */}
        <section className="order-1 lg:order-2 relative flex flex-col justify-center items-center px-5 py-12 sm:px-10 lg:px-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 w-[380px] h-[380px] rounded-full bg-indigo-500/20 dark:bg-indigo-500/25 blur-[95px] vision-aurora-blob"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 w-[340px] h-[340px] rounded-full bg-emerald-400/20 dark:bg-emerald-500/15 blur-[95px] vision-aurora-blob"
            style={{ animationDelay: "3s" }}
          />

          <div className="relative z-10 w-full max-w-[460px] vision-fade-up">
            <div className="flex flex-col items-center text-center mb-7">
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                <VisionMark size={32} />
                <span className="font-display font-extrabold text-[19px] tracking-[0.16em] text-slate-900 dark:text-white">
                  VISION
                </span>
              </Link>

              <h1 className="font-display font-extrabold text-[26px] sm:text-[31px] tracking-[-0.025em] text-slate-900 dark:text-white">
                Create your account
              </h1>
              <p className="mt-1.5 text-[13.5px] text-slate-500 dark:text-slate-400">
                {selectedPlan
                  ? `Selected plan: ${selectedPlan.toUpperCase()} · 30-day free trial`
                  : "Register to join your church community or start your 30-day free trial"}
              </p>
            </div>

            {successMsg && (
              <div className="mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {successMsg}
              </div>
            )}

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Adaobi"
                    {...form.register("firstName")}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                  />
                  {form.formState.errors.firstName && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {form.formState.errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Nwosu"
                    {...form.register("lastName")}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                  />
                  {form.formState.errors.lastName && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {form.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...form.register("email")}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                  />
                  {form.formState.errors.email && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+234 803 000 1122"
                    {...form.register("phoneNumber")}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                  />
                  {form.formState.errors.phoneNumber && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {form.formState.errors.phoneNumber.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Gender
                  </label>
                  <select
                    {...form.register("gender")}
                    className="w-full h-11 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Church Status
                  </label>
                  <select
                    {...form.register("churchStatus")}
                    className="w-full h-11 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30"
                  >
                    <option value="MEMBER">Member</option>
                    <option value="FIRST_TIMER">First Timer</option>
                    <option value="VISITOR">Visitor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Role Type
                  </label>
                  <select
                    {...form.register("membershipType")}
                    className="w-full h-11 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30"
                  >
                    <option value="NON_WORKER">Member</option>
                    <option value="WORKER">Church Worker</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  placeholder="No 21 Church Street, Ada-George, Port Harcourt"
                  {...form.register("address")}
                  className="w-full h-11 px-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                />
                {form.formState.errors.address && (
                  <p className="mt-1 text-[11px] text-rose-500">
                    {form.formState.errors.address.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    {...form.register("password")}
                    className="w-full h-11 pl-3.5 pr-11 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {form.formState.errors.password && (
                  <p className="mt-1 text-[11px] text-rose-500">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 mt-2 rounded-xl bg-gradient-to-r from-[#6351F7] to-[#5B46F6] hover:from-[#5442EB] hover:to-[#4B36E5] text-white text-[14.5px] font-semibold shadow-[0_12px_28px_-6px_rgba(91,70,246,0.52)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Complete Registration
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center space-y-3 text-[13px]">
              <p className="text-slate-500 dark:text-slate-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline"
                >
                  Log in
                </Link>
              </p>
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* LEFT PANEL  SHOWCASE */}
        <section className="order-2 lg:order-1 bg-[#FAFBFD] dark:bg-[#090D16] border-t lg:border-t-0 lg:border-r border-slate-100 dark:border-slate-800/80 flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-16">
          <div className="max-w-[540px] mx-auto w-full vision-fade-up">
            <div className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#5B46F6] dark:text-indigo-400 mb-3">
              30-Day Free Trial
            </div>

            <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-slate-900 dark:text-white">
              Set up in minutes,
              <br />
              not months.
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-slate-500 dark:text-slate-400">
              Get instant access to member management, QR attendance, dedicated
              giving accounts, your branded member app, and Sunday Live Studio.
            </p>

            <div className="mt-8 space-y-3.5">
              {[
                {
                  num: "01",
                  title: "Create your account",
                  desc: "Sign up in seconds—no credit card required to start.",
                },
                {
                  num: "02",
                  title: "Connect dedicated giving funds",
                  desc: "Receive automatic Paystack, Flutterwave, and bank transfer tagging.",
                },
                {
                  num: "03",
                  title: "Send your first SMS on us",
                  desc: "30 free Vision SMS credits added to welcome your members.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white dark:bg-[#0F1422] border border-slate-200/80 dark:border-slate-800/90 p-4 flex items-start gap-3.5 shadow-sm"
                >
                  <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[#5B46F6]/10 text-[#5B46F6] dark:text-indigo-300 shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {step.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                No card needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                30 free SMS credits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Cancel anytime
              </span>
            </div>
          </div>
        </section>
      </main>

      <VisionFooter />
    </div>
  );
}
