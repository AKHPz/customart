'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Artwork {
  id: number;
  title: string;
  artist: string;
  price: number | null;
  status: string;
  image: string;
}

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterStatus, setFilterStatus] = useState('all');

  
  const artworks: Artwork[] = [
    { id: 1, title: "تابلو طرح آهو", artist: "علی رضایی", price: 3000000, status: "موجود", image: "" },
    { id: 2, title: "جامدادی پارچه‌ای", artist: "علی رضایی", price: null, status: "در حال ساخت", image: "" },
    { id: 3, title: "تابلو فرش فردوسی", artist: "علی رضایی", price: null, status: "در حال ساخت", image: "" },
    { id: 4, title: "کلاه حصیری", artist: "علی رضایی", price: null, status: "ناموجود", image: "" },
    { id: 5, title: "تابلو طبیعت", artist: "سارا محمدی", price: 4500000, status: "موجود", image: "" },
    { id: 6, title: "مجسمه سفالی", artist: "رضا کریمی", price: 1800000, status: "موجود", image: "" },
  ];

  
  const filteredArtworks = artworks
    .filter((art) => {
      const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           art.artist.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || art.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price-high') return (b.price || 0) - (a.price || 0);
      return b.id - a.id; 
    });

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-8 font-vazirmatn">
      <div className="mx-auto max-w-6xl">
        {}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">گالری آثار</h1>
            <p className="mt-1 text-gray-600">آثار هنری آماده و در حال ساخت هنرمندان</p>
          </div>

          <Link 
            href="/create-order" 
            className="rounded-2xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0C5E57]"
          >
            سفارش دلخواه
          </Link>
        </div>

        {}
        <div className="mb-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">جستجو</label>
              <input
                type="text"
                placeholder="جستجو در عنوان یا نام هنرمند..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">وضعیت</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0F766E] focus:outline-none"
              >
                <option value="all">همه</option>
                <option value="موجود">موجود</option>
                <option value="در حال ساخت">در حال ساخت</option>
                <option value="ناموجود">ناموجود</option>
              </select>
            </div>

            {}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">مرتب‌سازی</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0F766E] focus:outline-none"
              >
                <option value="newest">جدیدترین</option>
                <option value="price-low">ارزان‌ترین</option>
                <option value="price-high">گران‌ترین</option>
              </select>
            </div>
          </div>
        </div>

        {}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredArtworks.length > 0 ? (
            filteredArtworks.map((artwork) => (
              <Link 
                key={artwork.id} 
                href={`/artwork/${artwork.id}`}
                className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {}
                <div className="aspect-[4/3] w-full bg-gray-200"></div>

                {}
                <div className="p-4">
                  <h3 className="mb-1 font-semibold text-gray-900 group-hover:text-[#0F766E]">
                    {artwork.title}
                  </h3>
                  <p className="mb-3 text-sm text-gray-500">{artwork.artist}</p>

                  {}
                  {artwork.price ? (
                    <p className="font-semibold text-[#0F766E]">
                      {artwork.price.toLocaleString()} تومان
                    </p>
                  ) : (
                    <span 
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        artwork.status === "در حال ساخت" 
                          ? "bg-yellow-100 text-yellow-700" 
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {artwork.status}
                    </span>
                  )}
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-gray-500">
              هیچ اثری با این فیلترها پیدا نشد.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}