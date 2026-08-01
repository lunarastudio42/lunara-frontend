import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WishlistState {
  itemIds: string[];
  isLoading: boolean;
}

const initialState: WishlistState = {
  itemIds: [],
  isLoading: false,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlist: (state, action: PayloadAction<string[]>) => {
      state.itemIds = action.payload;
    },
    toggleWishlistItem: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.itemIds.includes(id)) {
        state.itemIds = state.itemIds.filter((itemId) => itemId !== id);
      } else {
        state.itemIds.push(id);
      }
    },
    setWishlistLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    clearWishlist: (state) => {
      state.itemIds = [];
    },
  },
});

export const { setWishlist, toggleWishlistItem, setWishlistLoading, clearWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
