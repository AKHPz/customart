'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.phone || !formData.password) {
      setError('لطفاً شماره تلفن و رمز عبور را وارد کنید');
      return;
    }

    setLoading(true);

    
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 font-vazirmatn">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <span className="text-5xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">ورود با موفقیت انجام شد</h1>
          <p className="mt-4 text-gray-600">در حال انتقال به داشبورد...</p>
          <Link 
            href="/dashboard" 
            className="mt-8 inline-block rounded-2xl bg-[#0F766E] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0C5E57]"
          >
            رفتن به داشبورد
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 py-12 font-vazirmatn">
      <div className="w-full max-w-md">
        {}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">کاستومارت</h1>
          <p className="mt-3 text-lg text-gray-600">ورود به حساب کاربری</p>
        </div>

        {}
        <div className="rounded-3xl border border-gray-100 bg-white p-9 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                شماره تلفن
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm placeholder:text-gray-400 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="09123456789"
                required
              />
            </div>

            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                رمز عبور
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm placeholder:text-gray-400 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="رمز عبور خود را وارد کنید"
                required
              />
            </div>

            <div className="text-right">
              <Link href="#" className="text-sm text-[#0F766E] hover:underline">
                رمز عبور را فراموش کرده‌اید؟
              </Link>
            </div>

            {error && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-2xl bg-[#0F766E] py-4 text-sm font-semibold text-white transition hover:bg-[#0C5E57] disabled:cursor-not-allowed disabled:bg-[#0F766E]/70"
            >
              {loading ? 'در حال ورود...' : 'ورود'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            حساب کاربری ندارید؟{' '}
            <Link href="/register" className="font-medium text-[#0F766E] hover:underline">
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}