'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('رمز عبور و تکرار آن یکسان نیستند');
      return;
    }

    if (formData.password.length < 6) {
      setError('رمز عبور باید حداقل ۶ کاراکتر باشد');
      return;
    }

    setLoading(true);

    
    setTimeout(() => {
      setLoading(false);
      
      router.push('/verify');
    }, 1200);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 py-12 font-vazirmatn">
      <div className="w-full max-w-md">
        {}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">کاستومارت</h1>
          <p className="mt-3 text-lg text-gray-600">ایجاد حساب کاربری جدید</p>
        </div>

        {}
        <div className="rounded-3xl border border-gray-100 bg-white p-9 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm placeholder:text-gray-400 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="مثال: علی رضایی"
                required
              />
            </div>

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
                ایمیل
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm placeholder:text-gray-400 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="example@email.com"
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
                placeholder="حداقل ۶ کاراکتر"
                required
              />
            </div>

            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                تکرار رمز عبور
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm placeholder:text-gray-400 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="رمز عبور را دوباره وارد کنید"
                required
              />
            </div>

            {}
            {error && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-2xl bg-[#0F766E] py-4 text-sm font-semibold text-white transition hover:bg-[#0C5E57] disabled:cursor-not-allowed disabled:bg-[#0F766E]/70"
            >
              {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            قبلاً حساب دارید؟{' '}
            <Link href="/login" className="font-medium text-[#0F766E] hover:underline">
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}