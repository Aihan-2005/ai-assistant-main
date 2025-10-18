"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/services/authService";

export default function RegisterForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("تمام فیلدها الزامی است");
      return;
    }

    setLoading(true);
    try {
      const result = await register({ name, email, password });

      if (result.success) {
        alert("ثبت‌نام با موفقیت انجام شد!");
        router.push("/"); // بعد از ثبت‌نام، انتقال به صفحه ورود
      } else {
        alert(result.message || "ثبت‌نام ناموفق بود");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("خطا در اتصال به سرور.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex justify-center items-center bg-[#23242a] py-5">
      
      <div className="register-box relative shadow-lg shadow-cyan-500/50 w-[470px] h-[740px]">
        
        <div 
          className="register-gradient-1 absolute top-[-50%] left-[-50%] w-[470px] h-[740px] 
          animate-gradient-rotate origin-bottom-right gradient-layer-1"
        ></div>
        
        <div 
          className="register-gradient-2 absolute top-[-50%] left-[-50%] w-[470px] h-[740px] 
          animate-gradient-rotate origin-bottom-right gradient-layer-2 animation-delay-3000"
        ></div>
        
        {/* Form container */}
        <div className="absolute inset-[2px] bg-[#28292d] rounded-[50px_5px] form-container p-8 flex flex-col">
          
          {/* Title */}
          <div className="w-full mb-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-2 h-2 bg-[#45f3ff] rounded-full animate-pulse"></div>
              <h1 className="text-[#45f3ff] text-center text-xl font-bold">
                ثبت نام در وایزر
              </h1>
              <div className="w-2 h-2 bg-[#45f3ff] rounded-full animate-pulse"></div>
            </div>
            <p className="text-[#67adb7] text-center text-lg">حساب کاربری جدید</p>
          </div>

          <div className="flex justify-center mb-5">
            <img
              src="/img/icons8-login-100.png"
              alt="register"
              className="w-20 h-20 object-cover"
            />
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            
            {/* نام و نام خانوادگی */}
            <div className="w-full mt-5">
              <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-2xl p-3 flex items-center border border-[#45f3ff]">
                <input
                  type="text"
                  placeholder="نام و نام خانوادگی"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full outline-none text-right text-white placeholder-[#cdd1d2] bg-transparent"
                />
                <img
                  src="/img/icons8-user-32.png"
                  alt="user"
                  className="w-7 h-7 mr-2 pointer-events-none ml-4"
                />
              </div>
            </div>

            {/* ایمیل */}
            <div className="w-full mt-5">
              <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-2xl p-3 flex items-center border border-[#45f3ff]">
                <input
                  type="email"
                  placeholder="ایمیل"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full outline-none text-right text-white placeholder-[#cdd1d2] bg-transparent"
                />
                <img
                  src="/img/icons8-email-50.png"
                  alt="email"
                  className="w-7 h-7 mr-2 pointer-events-none ml-4"
                />
              </div>
            </div>

            {/* رمز عبور */}
            <div className="w-full mt-5">
              <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-2xl p-3 flex items-center border border-[#45f3ff]">
                <input
                  type="password"
                  placeholder="رمز عبور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full outline-none text-white placeholder-[#cdd1d2] text-right bg-transparent"
                />
                <img
                  src="/img/icons8-password-50.png"
                  alt="password"
                  className="w-7 h-7 mr-2 pointer-events-none ml-4"
                />
              </div>
            </div>

            {/* آیکون‌های تزئینی */}
            <div className="text-center my-6">
              <div className="flex justify-center items-center gap-4">
                <img 
                  src="/img/icons8-video-gallery-94.png" 
                  alt="video" 
                  className="w-10 h-10 opacity-70"
                />
                <img 
                  src="/img/36d1656a-2d3b-4181-b6f1-7e805b37fef2.jfif" 
                  alt="robot" 
                  className="w-12 h-12 rounded-full"
                />
                <img 
                  src="/img/icons8-video-48.png" 
                  alt="video" 
                  className="w-10 h-10 opacity-70"
                />
              </div>
            </div>

            {/* دکمه ثبت‌نام */}
            <div className="w-full mt-5">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#45f3ff] text-[#16100e] py-3 rounded-2xl cursor-pointer font-bold filter drop-shadow-[0_5px_10px_#45f3ff] hover:brightness-110 transition"
              >
                {loading ? "در حال ساخت حساب..." : "ساخت حساب کاربری"}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="relative w-full my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#67adb7]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#28292d] text-[#67adb7]">یا</span>
            </div>
          </div>

          {/* لینک ورود */}
          <div className="mt-4 text-center">
            <span className="text-[#67adb7] text-sm">حساب کاربری داری؟ </span>
            <Link href="/" className="text-[#45f3ff] hover:underline font-bold text-sm">
              وارد شو
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
