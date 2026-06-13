import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Artwork {
  id: number;
  title: string;
  artist: string;
  artistId: number;
  price: number | null;
  status: string;
  description: string;
  dimensions: string;
  material: string;
  image: string;
}

interface ArtworkState {
  list: Artwork[];
  loading: boolean;
  error: string | null;
}

const initialState: ArtworkState = {
  list: [
    {
      id: 1,
      title: "تابلو طرح آهو",
      artist: "علی رضایی",
      artistId: 1,
      price: 3000000,
      status: "موجود",
      description: "این تابلو با تکنیک رنگ روغن روی بوم نقاشی شده و الهام‌گرفته از طبیعت وحشی ایران است.",
      dimensions: "60 × 80 سانتی‌متر",
      material: "رنگ روغن روی بوم",
      image: "https://placehold.co/600x400?text=Artwork+1",
    },
    {
      id: 2,
      title: "جامدادی پارچه‌ای",
      artist: "علی رضایی",
      artistId: 1,
      price: null,
      status: "در حال ساخت",
      description: "جامدادی دست‌دوز با پارچه‌های باکیفیت و طرح‌های سنتی ایرانی.",
      dimensions: "۲۰ × ۱۰ سانتی‌متر",
      material: "پارچه و چرم طبیعی",
      image: "https://placehold.co/600x400?text=Artwork+2",
    },
    {
      id: 3,
      title: "تابلو طبیعت پاییزی",
      artist: "علی رضایی",
      artistId: 1,
      price: 2800000,
      status: "موجود",
      description: "تابلوی رنگ روغن با تم پاییزی و رنگ‌های گرم.",
      dimensions: "۵۰ × ۷۰ سانتی‌متر",
      material: "رنگ روغن روی بوم",
      image: "https://placehold.co/600x400?text=Artwork+3",
    },
    {
      id: 4,
      title: "نقاشی منظره کوهستان",
      artist: "علی رضایی",
      artistId: 1,
      price: 4200000,
      status: "موجود",
      description: "منظره کوهستانی با جزئیات بالا و رنگ‌های طبیعی.",
      dimensions: "۸۰ × ۶۰ سانتی‌متر",
      material: "رنگ روغن روی بوم",
      image: "https://placehold.co/600x400?text=Artwork+4",
    },
    {
      id: 5,
      title: "تابلو گل‌های وحشی",
      artist: "سارا محمدی",
      artistId: 2,
      price: 2500000,
      status: "موجود",
      description: "تابلوی گل‌های وحشی با سبک امپرسیونیسم.",
      dimensions: "۴۰ × ۶۰ سانتی‌متر",
      material: "رنگ روغن روی بوم",
      image: "https://placehold.co/600x400?text=Artwork+5",
    },
    {
      id: 6,
      title: "مجسمه سفالی مدرن",
      artist: "رضا کریمی",
      artistId: 3,
      price: 1800000,
      status: "موجود",
      description: "مجسمه سفالی مدرن با طراحی مینیمال و انتزاعی.",
      dimensions: "۲۵ × ۱۵ سانتی‌متر",
      material: "سفال لعاب‌دار",
      image: "https://placehold.co/600x400?text=Artwork+6",
    },
    {
      id: 7,
      title: "تابلو خطاطی نستعلیق",
      artist: "سارا محمدی",
      artistId: 2,
      price: 1500000,
      status: "موجود",
      description: "تابلوی خطاطی با شعر حافظ به سبک نستعلیق.",
      dimensions: "۵۰ × ۷۰ سانتی‌متر",
      material: "کاغذ و مرکب",
      image: "https://placehold.co/600x400?text=Artwork+7",
    },
    {
      id: 8,
      title: "سفالینه گلدان سنتی",
      artist: "رضا کریمی",
      artistId: 3,
      price: 950000,
      status: "موجود",
      description: "گلدان سفالی دست‌ساز با نقوش سنتی ایرانی.",
      dimensions: "۳۰ × ۲۰ سانتی‌متر",
      material: "سفال",
      image: "https://placehold.co/600x400?text=Artwork+8",
    },
    {
      id: 9,
      title: "تابلو مینیاتور ایرانی",
      artist: "علی رضایی",
      artistId: 1,
      price: 5500000,
      status: "موجود",
      description: "تابلوی مینیاتور با موضوع داستان‌های شاهنامه.",
      dimensions: "۳۰ × ۴۰ سانتی‌متر",
      material: "رنگ و طلا روی کاغذ",
      image: "https://placehold.co/600x400?text=Artwork+9",
    },
    {
    id: 10,
    title: "مجسمه چوبی پرنده",
    artist: "سارا محمدی",
    artistId: 2,
    price: 1200000,
    status: "موجود",           // ← این را از "در حال ساخت" به "موجود" تغییر بده
    description: "مجسمه چوبی دست‌تراش با الهام از پرندگان ایرانی.",
    dimensions: "۳۵ × ۲۵ سانتی‌متر",
    material: "چوب گردو",
    image: "https://placehold.co/600x400?text=Artwork+10",
  },
  ],
  loading: false,
  error: null,
};

const artworkSlice = createSlice({
  name: 'artwork',
  initialState,
  reducers: {
    setArtworks: (state, action: PayloadAction<Artwork[]>) => {
      state.list = action.payload;
    },
    addArtwork: (state, action: PayloadAction<Artwork>) => {
      state.list.push(action.payload);
    },
  },
});

export const { setArtworks, addArtwork } = artworkSlice.actions;
export default artworkSlice.reducer;