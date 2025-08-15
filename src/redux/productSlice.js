import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, title: 'Motorcycle', description: 'Engine: Honda, Model: Dream 125, Type: 4-stroke, OHC, Combustion: Direct', price: 450000 },
  { id: 2, title: 'Washing Machine', description: 'Wash Cpacity: 12kg, Type: Steam, Dimensions: 600*850*565 (mm), Color: White', price: 130000 },
  { id: 3, title: 'Tesla', description: 'Model:Y, Year: 2024, Color: Black, Engine: 74kwh 450hp, Mileage: 35000km', price: 7300000 },
  { id: 4, title: 'Samsung Mobile', description: 'Model: Galaxy Note 10 Plus 5G, Condition: Used, Internal Storage: 256GB, Ram: 12GB', price: 37000 },
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;
