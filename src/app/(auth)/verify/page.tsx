'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function VerifyPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (code.length !== 6) {
      setError('لطفاً کد ۶ رقمی را به درستی وارد کنید');
      return;
    }

    setLoading(true);

    
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  const handleResendCode = async () => {
    setResendLoading(true);
    setError('');

    
    setTimeout(() => {
      setResendLoading(false);
      alert('کد جدید برای شما ارسال شد.');
    }, 1000);
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 font-vazirmatn">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <span className="text-5xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">حساب کاربری تأیید شد</h1>
          <p className="mt-4 text-gray-600">
            حساب شما با موفقیت فعال شد. اکنون می‌توانید وارد شوید.
          </p>
          <Link 
            href="/login" 
            className="mt-8 inline-block rounded-2xl bg-[#0F766E] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0C5E57]"
          >
            ورود به حساب کاربری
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
          <p className="mt-3 text-lg text-gray-600">تأیید حساب کاربری</p>
        </div>

        {}
        <div className="rounded-3xl border border-gray-100 bg-white p-9 shadow-sm">
          <div className="mb-6 text-center">
            <p className="text-gray-600">
              کد ۶ رقمی ارسال شده به شماره تلفن و ایمیل خود را وارد کنید.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {}
            <div>
              <label className="mb-2 block text-center text-sm font-medium text-gray-700">
                کد تأیید
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, '');
                  if (value.length <= 6) setCode(value);
                }}
                className="w-full rounded-2xl border border-gray-200 px-5 py-4 text-center text-2xl tracking-[12px] placeholder:text-gray-300 focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
                placeholder="123456"
                maxLength={6}
                required
              />
            </div>

            {}
            {error && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                {error}
              </div>
            )}

            {}
            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="mt-2 w-full rounded-2xl bg-[#0F766E] py-4 text-sm font-semibold text-white transition hover:bg-[#0C5E57] disabled:cursor-not-allowed disabled:bg-[#0F766E]/70"
            >
              {loading ? 'در حال بررسی...' : 'تأیید کد'}
            </button>
          </form>

          {}
          <div className="mt-6 text-center">
            <button
              onClick={handleResendCode}
              disabled={resendLoading}
              className="text-sm text-[#0F766E] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              {resendLoading ? 'در حال ارسال مجدد...' : 'ارسال مجدد کد'}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          کد را دریافت نکردید؟{' '}
          <button onClick={handleResendCode} className="text-[#0F766E] hover:underline">
            ارسال مجدد
          </button>
        </p>
      </div>
    </div>
  );
}