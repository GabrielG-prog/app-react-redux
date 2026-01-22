import * as ProductList from '../common/models';
import { createSelector } from '@reduxjs/toolkit';

export const getProductList = (state) => state?.list

export const getTotalOrder = (state) => getProductList(state).reduce((prv, cur) => Math.round((cur.price + prv) * 100) / 100, 0)

export const isVoucherAvailable = (state) => getProductList(state).find((product) => product.title === "Super Crémeux")

export const getQuantityProductPerName = (name) => (state) => getProductList(state).filter((product) => product.title === name).length

const selectProductList = (state) => state.list;

export const getListQuantityProductPerName = createSelector(
  [selectProductList],
  (productList) => {
    const result = Object.values(ProductList).map((product) => ({
      title: product.title,
      quantity: productList.filter((p) => p.title === product.title).length,
    }));
    return result;
  }
);