'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function HomePage() {
  const artworks = useSelector((state: RootState) => state.artwork.list);
  const artists = useSelector((state: RootState) => state.artist.list);

  const featuredArtworks = artworks.slice(0, 6);
  const topArtists = artists.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-vazirmatn">
      {/* Hero Section */}
      <section className="flex min-h-[90vh] items-center justify-center bg-[#0F766E] px-6 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            هنر را شخصی‌سازی کن
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-white/90">
            ارتباط مستقیم با هنرمندان حرفه‌ای و سفارش آثار هنری دلخواهت
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link 
              href="/gallery" 
              className="rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-[#0F766E] transition hover:bg-gray-100"
            >
              مشاهده گالری آثار
            </Link>
            <Link 
              href="/create-order" 
              className="rounded-2xl border-2 border-white px-8 py-4 text-lg font-semibold text-white transition hover:bg-white hover:text-[#0F766E]"
            >
              سفارش سفارشی
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">آثار منتخب</h2>
            <p className="mt-2 text-gray-600">جدیدترین و محبوب‌ترین آثار هنرمندان</p>
          </div>
          <Link href="/gallery" className="hidden text-[#0F766E] hover:underline md:block">
            مشاهده همه آثار →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {featuredArtworks.map((artwork) => (
            <Link 
              key={artwork.id} 
              href={`/artwork/${artwork.id}`}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-200">
                {artwork.image && (
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="mb-1 font-semibold text-gray-900 group-hover:text-[#0F766E]">{artwork.title}</h3>
                <p className="text-sm text-gray-500">{artwork.artist}</p>
                {artwork.price && (
                  <p className="mt-2 font-semibold text-[#0F766E]">
                    {artwork.price.toLocaleString()} تومان
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">هنرمندان برتر</h2>
            <p className="mt-2 text-gray-600">با استعدادترین هنرمندان کاستومارت</p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
            {topArtists.map((artist) => (
              <Link 
                key={artist.id} 
                href={`/artist/${artist.id}`}
                className="group flex flex-col items-center rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-[#0F766E]">
                  {artist.profileImage ? (
                    <img src={artist.profileImage} alt={artist.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-200 text-3xl text-gray-400">👤</div>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#0F766E]">{artist.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600">{artist.bio}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">چرا کاستومارت؟</h2>
            <p className="mt-3 text-gray-600">تجربه‌ای متفاوت در سفارش آثار هنری</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F766E]/10 text-3xl">🎨</div>
              <h3 className="mb-3 text-xl font-semibold">سفارش شخصی‌سازی شده</h3>
              <p className="text-gray-600">هر آنچه در ذهن داری را به هنرمند سفارش بده و اثر منحصر به فرد دریافت کن.</p>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F766E]/10 text-3xl">🤝</div>
              <h3 className="mb-3 text-xl font-semibold">ارتباط مستقیم با هنرمند</h3>
              <p className="text-gray-600">بدون واسطه با هنرمند مورد علاقه‌ات در ارتباط باش و جزئیات را هماهنگ کن.</p>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F766E]/10 text-3xl">🛡️</div>
              <h3 className="mb-3 text-xl font-semibold">امنیت و تضمین کیفیت</h3>
              <p className="text-gray-600">پرداخت امن و تضمین کیفیت آثار تا زمان تحویل به تو.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">درباره کاستومارت</h3>
              <p className="text-gray-600 leading-relaxed">
                کاستومارت بستری برای ارتباط مستقیم میان هنرمندان و علاقه‌مندان به هنر است. 
                ما معتقدیم هر اثر هنری باید داستانی شخصی داشته باشد. 
                اینجا می‌توانید آثار آماده را بخرید یا اثر دلخواهتان را سفارش دهید.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900">دسترسی سریع</h4>
                <ul className="space-y-2 text-gray-600">
                  <li><Link href="/gallery" className="hover:text-[#0F766E]">گالری آثار</Link></li>
                  <li><Link href="/create-order" className="hover:text-[#0F766E]">سفارش سفارشی</Link></li>
                  <li><Link href="/register" className="hover:text-[#0F766E]">ثبت‌نام هنرمند</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-3 font-semibold text-gray-900">پشتیبانی</h4>
                <ul className="space-y-2 text-gray-600">
                  <li><Link href="/support" className="hover:text-[#0F766E]">تماس با ما</Link></li>
                  <li><Link href="/profile" className="hover:text-[#0F766E]">حساب کاربری</Link></li>
                  <li><a href="#" className="hover:text-[#0F766E]">سوالات متداول</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} کاستومارت. کلیه حقوق این سایت محفوظ است.
        </div>
      </footer>
    </div>
  );
}