import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Artist {
  id: number;
  name: string;
  bio: string;
  profileImage: string;
}

interface ArtistState {
  list: Artist[];
  loading: boolean;
  error: string | null;
}

const initialState: ArtistState = {
  list: [
    {
      id: 1,
      name: "علی رضایی",
      bio: "هنرمند با تمرکز بر نقاشی رنگ روغن و آثار الهام‌گرفته از طبیعت و فرهنگ ایرانی. بیش از ۱۵ سال تجربه در زمینه نقاشی و هنرهای تجسمی.",
      profileImage: "https://placehold.co/200x200?text=Artist",
    },
    {
      id: 2,
      name: "سارا محمدی",
      bio: "هنرمند متخصص در مینیاتور و خطاطی ایرانی. دارای مدرک کارشناسی ارشد هنرهای تجسمی از دانشگاه تهران.",
      profileImage: "https://placehold.co/200x200?text=Artist",
    },
    {
      id: 3,
      name: "رضا کریمی",
      bio: "مجسمه‌ساز و سفالگر با سبک مدرن و مینیمال. آثار او در چندین نمایشگاه داخلی و خارجی به نمایش درآمده است.",
      profileImage: "https://placehold.co/200x200?text=Artist",
    },
  ],
  loading: false,
  error: null,
};

const artistSlice = createSlice({
  name: 'artist',
  initialState,
  reducers: {
    setArtists: (state, action: PayloadAction<Artist[]>) => {
      state.list = action.payload;
    },
    addArtist: (state, action: PayloadAction<Artist>) => {
      state.list.push(action.payload);
    },
  },
});

export const { setArtists, addArtist } = artistSlice.actions;
export default artistSlice.reducer;