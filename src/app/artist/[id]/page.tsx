'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function ArtistPage() {
  const params = useParams();
  const artistId = Number(params.id);

  const artists = useSelector((state: RootState) => state.artist.list);
  const artworks = useSelector((state: RootState) => state.artwork.list);

  const artist = artists.find((a) => a.id === artistId);
  const artistArtworks = artworks.filter((art) => art.artistId === artistId);

  if (!artist) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] font-vazirmatn">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">هنرمند پیدا نشد</h1>
          <Link href="/gallery" className="mt-4 inline-block text-[#0F766E] hover:underline">
            بازگشت به گالری
          </Link>
        </div>
      </div>
    );
  }

  // نظرات فیک
  const reviews = [
    { id: 1, name: "مریم احمدی", comment: "کارهای آقای رضایی فوق‌العاده است. کیفیت و جزئیات آثارش بی‌نظیر است.", rating: 5 },
    { id: 2, name: "حسین کریمی", comment: "از خرید تابلو خیلی راضی هستم. ارسال سریع و بسته‌بندی عالی بود.", rating: 4 },
    { id: 3, name: "زهرا موسوی", comment: "هنرمند بسیار بااستعداد و خوش‌اخلاقی هستند. حتماً دوباره خرید خواهم کرد.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-10 font-vazirmatn">
      <div className="mx-auto max-w-6xl">
        <Link href="/gallery" className="mb-8 inline-flex items-center text-sm text-[#0F766E] hover:underline">
          ← بازگشت به گالری
        </Link>

        {/* هدر هنرمند */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 h-28 w-28 rounded-full bg-gray-200"></div>
          <h1 className="text-3xl font-bold text-gray-900">{artist.name}</h1>
          <p className="mt-3 max-w-lg text-gray-600">{artist.bio}</p>
        </div>

        {/* بخش درباره من */}
        <div className="mb-12 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">درباره من</h2>
          <p className="leading-relaxed text-gray-600">{artist.bio}</p>
        </div>

        {/* آثار این هنرمند */}
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">آثار این هنرمند</h2>
          {artistArtworks.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {artistArtworks.map((artwork) => (
                <Link
                  key={artwork.id}
                  href={`/artwork/${artwork.id}`}
                  className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="aspect-[4/3] w-full bg-gray-200"></div>
                  <div className="p-4">
                    <h3 className="mb-1 font-semibold text-gray-900 group-hover:text-[#0F766E]">
                      {artwork.title}
                    </h3>
                    <p className="mb-3 text-sm text-gray-500">{artwork.artist}</p>

                    {artwork.price ? (
                      <p className="font-semibold text-[#0F766E]">
                        {artwork.price.toLocaleString()} تومان
                      </p>
                    ) : (
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        artwork.status === "در حال ساخت" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"
                      }`}>
                        {artwork.status}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">هنوز اثری از این هنرمند ثبت نشده است.</p>
          )}
        </div>

        {/* نظرات درباره هنرمند */}
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">نظرات درباره هنرمند</h2>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">{review.name}</span>
                  <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="mt-2 text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}