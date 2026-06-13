'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function ArtworkDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const artworks = useSelector((state: RootState) => state.artwork.list);
  const artwork = artworks.find((art) => art.id === id);

  if (!artwork) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] font-vazirmatn">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">اثر پیدا نشد</h1>
          <Link href="/gallery" className="mt-4 inline-block text-[#0F766E] hover:underline">
            بازگشت به گالری
          </Link>
        </div>
      </div>
    );
  }

  const artistOtherWorks = artworks
    .filter((art) => art.artistId === artwork.artistId && art.id !== artwork.id)
    .slice(0, 4);

  const relatedArtworks = artworks
    .filter((art) => art.id !== artwork.id && art.artistId !== artwork.artistId)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-10 font-vazirmatn">
      <div className="mx-auto max-w-6xl">
        <Link href="/gallery" className="mb-8 inline-flex items-center text-sm text-[#0F766E] hover:underline">
          ← بازگشت به گالری
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            {artwork.image ? (
              <img src={artwork.image} alt={artwork.title} className="h-full w-full object-cover" />
            ) : (
              <div className="aspect-[4/3] w-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">تصویر باکیفیت اثر</span>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{artwork.title}</h1>
            <Link href={`/artist/${artwork.artistId}`} className="mt-2 inline-block text-xl text-[#0F766E] hover:underline">
              {artwork.artist}
            </Link>

            <div className="my-6">
              {artwork.price ? (
                <p className="text-3xl font-semibold text-[#0F766E]">{artwork.price.toLocaleString()} تومان</p>
              ) : (
                <span className={`inline-block rounded-full px-5 py-1.5 text-sm font-medium ${
                  artwork.status === "در حال ساخت" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"
                }`}>
                  {artwork.status}
                </span>
              )}
            </div>

            <div className="space-y-3 text-sm mb-8">
              <p><span className="font-medium text-gray-700">ابعاد:</span> {artwork.dimensions}</p>
              <p><span className="font-medium text-gray-700">جنس:</span> {artwork.material}</p>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">توضیحات اثر</h3>
              <p className="leading-relaxed text-gray-600">{artwork.description}</p>
            </div>

            <div>
              {artwork.status === "موجود" && artwork.price ? (
                <button className="w-full rounded-2xl bg-[#0F766E] py-4 text-white font-semibold text-lg hover:bg-[#0C5E57] transition">
                  سفارش این اثر
                </button>
              ) : (
                <button disabled className="w-full rounded-2xl bg-gray-300 py-4 text-gray-600 font-semibold cursor-not-allowed">
                  {artwork.status}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">دیگر آثار این هنرمند</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {artistOtherWorks.length > 0 ? (
              artistOtherWorks.map((item) => (
                <Link key={item.id} href={`/artwork/${item.id}`} className="group rounded-3xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition">
                  <div className="aspect-[4/3] w-full bg-gray-200 rounded-2xl mb-4"></div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-[#0F766E]">{item.title}</h4>
                  <p className="text-[#0F766E] font-medium mt-1">{item.price?.toLocaleString()} تومان</p>
                </Link>
              ))
            ) : (
              <p className="text-gray-500">هنوز اثر دیگری از این هنرمند ثبت نشده است.</p>
            )}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">آثار مرتبط</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {relatedArtworks.map((item) => (
              <Link key={item.id} href={`/artwork/${item.id}`} className="group rounded-3xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition">
                <div className="aspect-[4/3] w-full bg-gray-200 rounded-2xl mb-4"></div>
                <h4 className="font-semibold text-gray-900 group-hover:text-[#0F766E]">{item.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{item.artist}</p>
                <p className="text-[#0F766E] font-medium mt-1">{item.price?.toLocaleString()} تومان</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}