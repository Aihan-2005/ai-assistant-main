'use client';
import { useState } from 'react';

export default function ChatPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#23242a]">
      
      
      <header className="bg-[#28292d] text-white p-4 flex justify-between items-center border-b border-[#45f3ff]">
        
        <div className="w-10 h-10 bg-[#45f3ff] rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-[#16100e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        
        
        <button className="text-2xl font-bold text-[#45f3ff]">⋯</button>
      </header>

      {/* محتوای اصلی */}
      <div className="flex-1 p-6 max-w-6xl mx-auto w-full flex flex-col">
        
       
        <div className="text-center mb-8 flex-1 flex items-center justify-center">
          <div className="bg-[rgba(255,255,255,0.1)] rounded-2xl p-6 border border-[#45f3ff]">
            <p className="text-[#45f3ff] text-2xl">سلام چطور میتونم کمکتون کنم؟</p>
          </div>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
        
          <div className="bg-[rgba(255,255,255,0.1)] rounded-2xl p-6 text-center hover:shadow-xl transition cursor-pointer border border-[#45f3ff] hover:shadow-cyan-500/50 group backdrop-blur-sm">
            <div className="w-16 h-16 bg-[rgba(69,243,255,0.2)] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#015c62] transition">
              <svg className="w-8 h-8 text-[#45f3ff] group-hover:text-[#99f8ff] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-[#45f3ff] font-semibold group-hover:text-[#99f8ff] transition">تبدیل متن به عکس</h3>
          </div>

          
          <div className="bg-[rgba(255,255,255,0.1)] rounded-2xl p-6 text-center hover:shadow-xl transition cursor-pointer border border-[#45f3ff] hover:shadow-cyan-500/50 group backdrop-blur-sm">
            <div className="w-16 h-16 bg-[rgba(69,243,255,0.2)] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[015c62] transition">
              <svg className="w-8 h-8 text-[#45f3ff] group-hover:text-[#99f8ff] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-[#45f3ff] font-semibold group-hover:text-[#99f8ff] transition">تبدیل عکس به ویدئو</h3>
          </div>

          
          <div className="bg-[rgba(255,255,255,0.1)] rounded-2xl p-6 text-center hover:shadow-xl transition cursor-pointer border border-[#45f3ff] hover:shadow-cyan-500/50 group backdrop-blur-sm">
            <div className="w-16 h-16 bg-[rgba(69,243,255,0.2)] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[015c62] transition">
              <svg className="w-8 h-8 text-[#45f3ff] group-hover:text-[#99f8ff] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-[#45f3ff] font-semibold group-hover:text-[#99f8ff] transition">تبدیل متن به ویدئو</h3>
          </div>
        </div>

       
        <div className="bg-[rgba(255,255,255,0.1)] rounded-2xl p-4 border border-[#45f3ff] backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="پیام خود را بنویسید"
              className="flex-1 outline-none text-white placeholder-[#cdd1d2] text-lg bg-transparent"
            />
            <button className="bg-[#45f3ff] text-[#16100e] p-3 rounded-full hover:bg-[#99f8ff] transition filter drop-shadow-[0_2px_8px_#45f3ff] hover:drop-shadow-[#015c62]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}