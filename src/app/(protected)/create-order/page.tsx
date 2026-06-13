'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function CreateOrderPage() {
  const artists = useSelector((state: RootState) => state.artist.list);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dimensions: '',
    material: '',
    budget: '',
    deadline: '',
    artistId: '',
  });

  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles([...files, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description) {
      setError('لطفاً عنوان و توضیحات را وارد کنید');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 font-vazirmatn">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <span className="text-5xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">سفارش شما ثبت شد</h1>
          <p className="mt-4 text-gray-600">
            درخواست شما با موفقیت ثبت شد. {formData.artistId ? 'هنرمند انتخابی به زودی با شما تماس خواهد گرفت.' : 'سفارش شما به صورت عمومی منتشر شد و هنرمندان می‌توانند پیشنهاد دهند.'}
          </p>
          <Link href="/dashboard" className="mt-8 inline-block rounded-2xl bg-[#0F766E] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0C5E57]">
            رفتن به داشبورد
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-10 font-vazirmatn">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">سفارش سفارشی</h1>
          <p className="mt-3 text-gray-600">جزئیات اثر هنری مورد نظر خود را مشخص کنید</p>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">عنوان اثر</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="مثال: تابلو منظره کوهستان"
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">توضیحات و جزئیات</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="لطفاً جزئیات اثر مورد نظر خود را بنویسید..."
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">انتخاب هنرمند (اختیاری)</label>
              <select
                name="artistId"
                value={formData.artistId}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
              >
                <option value="">سفارش عمومی (بدون انتخاب هنرمند خاص)</option>
                {artists.map((artist) => (
                  <option key={artist.id} value={artist.id}>
                    {artist.name}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500">
                اگر هنرمندی انتخاب نکنید، سفارش شما به صورت عمومی منتشر می‌شود.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">ابعاد مورد نظر</label>
                <input
                  type="text"
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleChange}
                  placeholder="مثال: ۶۰ × ۸۰ سانتی‌متر"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">جنس و تکنیک</label>
                <input
                  type="text"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  placeholder="مثال: رنگ روغن روی بوم"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">بودجه تقریبی (تومان)</label>
                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="مثال: ۳ تا ۵ میلیون"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">مهلت مورد نظر</label>
                <input
                  type="text"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  placeholder="مثال: تا پایان مرداد ۱۴۰۵"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">تصاویر مرجع (اختیاری)</label>
              <div className="rounded-2xl border border-dashed border-gray-300 p-6 text-center">
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer text-[#0F766E] hover:underline">
                  انتخاب فایل‌ها
                </label>
                <p className="mt-1 text-xs text-gray-500">حداکثر ۵ فایل</p>
              </div>

              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-2 text-sm">
                      <span>{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-600"
                      >
                        حذف
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-2xl bg-[#0F766E] py-4 text-lg font-semibold text-white transition hover:bg-[#0C5E57] disabled:bg-[#0F766E]/70"
            >
              {loading ? 'در حال ارسال درخواست...' : 'ثبت سفارش سفارشی'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}