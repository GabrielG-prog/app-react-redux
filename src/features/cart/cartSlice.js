import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getListQuantityProductPerName } from "../../app/selectors";
import * as ProductList from '../../common/models';

const TIME_TO_RESET_ORDER = 120000;
let timeOutInstance = null;

export const resetOrderThunk = createAsyncThunk(
  'cart/resetOrderThunk',
  async () => {
    timeOutInstance && clearTimeout(timeOutInstance);
    return new Promise((resolve, reject) => {
      timeOutInstance = setTimeout(() => {
        reject();
      }, TIME_TO_RESET_ORDER);
    });
  }
);

export const addProductThunk = createAsyncThunk(
  'cart/addProductThunk',
  async (product, thunkApi) => {
    thunkApi.dispatch(cartSlice.actions.addProduct(product));
    thunkApi.dispatch(resetOrderThunk());
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const state = thunkApi.getState();
        const numberProductPerName = getListQuantityProductPerName(state);
        const numberForSpecialOffer = numberProductPerName.find(
          (item) => item.title === "Poulet Croquant"
        )?.quantity;

        if (numberForSpecialOffer && numberForSpecialOffer % 2 === 0) {
          if (window.confirm("Voulez-vous ajouter une troisième fois ce produit à moitié prix ?")) {
            resolve();
          } else {
            reject();
          }
        } else {
          reject();
        }
      }, 5000);
    });
  }
);

export const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addProduct: (state, action) => {
      return [...state, action.payload];
    },
    removeProduct: (state, action) => {
      return state.filter((_, index) => index !== action.payload);
    },
    applyVoucher: (state, action) => {
      return state.map((item) =>
        item.title === 'Super Crémeux'
          ? { ...item, price: action.payload.price }
          : item
      );
    },
    clearCart: () => {
      return [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addProductThunk.fulfilled, (state) => {
      const specialOffer = ProductList.PouletCroquant;
      return [
        ...state,
        {
          ...specialOffer,
          price:
            Math.round((ProductList.PouletCroquant.price / 2) * 100) / 100,
        },
      ];
    });
    builder.addCase(addProductThunk.rejected, (state) => state);
  },
});

export const {
  addProduct,
  removeProduct,
  applyVoucher,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
