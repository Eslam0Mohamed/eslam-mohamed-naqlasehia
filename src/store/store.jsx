import { configureStore } from "@reduxjs/toolkit";
import { productsReducer } from "./products.slice";
 
export const myStore = configureStore({
    reducer:{
        productsReducer,
    }
})