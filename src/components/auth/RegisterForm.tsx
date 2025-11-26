"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login, getCurrentUser } from "@/services/authService";
import toast from "react-hot-toast";

export default function WelcomeForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error("نام کاربری و رمز عبور لازم است");
      return;
    }

    if (password.length < 8) {
      toast.error("رمز عبور باید حداقل ۸ کاراکتر باشد");
      return;
    }

    setLoading(true);
    try {
      await login({ username, password });
      const user = await getCurrentUser();

      if (user) {
        toast.success(`خوش آمدی ${user.name || username} 👋`);
        router.push("/chat");
      } else {
        toast.error("ورود ناموفق بود!");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/v1/auth/google";
  };

  return (
    <div className="min-h-screen w-screen flex justify-center items-center bg-[#23242a] py-5">
      <div className="relative shadow-lg shadow-cyan-500/50 w-[470px] h-[740px] bg-[#1c1c1c] rounded-[50px_5px] overflow-hidden">
        <div className="absolute top-[-50%] left-[-50%] w-[370px] h-[450px] bg-gradient-to-r from-transparent via-[#45f3ff] to-[#45f3ff] animate-gradient-rotate origin-bottom-right"></div>
        <div className="absolute top-[-50%] left-[-50%] w-[370px] h-[450px] bg-gradient-to-r from-transparent via-[#45f3ff] to-[#45f3ff] animate-gradient-rotate origin-bottom-right animation-delay-3000"></div>

        <div className="absolute inset-[2px] bg-[#28292d] rounded-[50px_5px] p-8 flex flex-col">
          <div className="w-full mb-5">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-2 h-2 bg-[#45f3ff] rounded-full animate-pulse"></div>
              <h1 className="text-[#45f3ff] text-center text-xl font-bold">هوش مصنوعی وایزر</h1>
              <div className="w-2 h-2 bg-[#45f3ff] rounded-full animate-pulse"></div>
            </div>
            <p className="text-[#67adb7] text-center text-lg">خوش آمدید</p>
          </div>

          <div className="flex justify-center mb-5">
            <image
              src="/img/photo21446213822.jpg"
              alt="logo"
              className="rounded-full w-[130px] h-[130px] object-cover"
            />
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Username */}
            <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-2xl p-3 flex items-center">
              <input
                type="text"
                placeholder="نام کاربری"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full outline-none text-right text-white placeholder-[#cdd1d2] bg-transparent"
              />
              <image
                src="/img/icons8-user-32.png"
                alt="user"
                className="w-7 h-7 ml-4 opacity-90"
              />
            </div>

            {/* Password */}
            <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-2xl p-3 flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="رمز عبور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none text-white placeholder-[#cdd1d2] text-right bg-transparent"
              />
              <image
                src={showPassword ? "/img/icons8-hide-48.png" : "/img/icons8-eye-48.png"}
                alt="toggle"
                className="w-6 h-6 ml-3 cursor-pointer opacity-80 hover:opacity-100"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>

            <div className="text-center font-bold pt-4">
              <a href="#" className="text-[#67adb7] text-sm hover:underline">
                رمز عبور خود را فراموش کرده‌اید؟
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#45f3ff] text-[#16100e] py-3 rounded-2xl cursor-pointer font-medium drop-shadow-[0_5px_10px_#45f3ff] hover:brightness-110 transition"
            >
              {loading ? "در حال ورود..." : "ورود"}
            </button>
          </form>

          <div className="relative w-full my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#67adb7]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#28292d] text-[#67adb7]">یا</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full bg-[#003453] hover:drop-shadow-[0_5px_10px_#45f3ff] text-[#45f3ff] text-base font-bold py-3 px-6 rounded-2xl flex items-center justify-center gap-3 transition mb-4"
          >
            <span>ورود با گوگل</span>
            <div className="w-6 h-6 rounded-full">
              <img src="/img/icons8-google-48.png" alt="google" />
            </div>
          </button>

          <div className="mt-4 text-center">
            <span className="text-[#67adb7] text-sm">حساب کاربری ندارید؟ </span>
            <Link href="/register" className="text-[#45f3ff] hover:underline font-bold text-sm">
              ثبت نام کنید
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
