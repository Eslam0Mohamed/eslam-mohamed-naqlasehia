import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getProducts = createAsyncThunk("products/getProducts", async function () {
    const { data } = await axios.get("https://fakestoreapi.com/products")
    
  return data
})




const products = createSlice({
    name: "products",
    initialState: {
        data: [],
        isLoading: true,
        isError: false,
    },
    extraReducers: function (builder) {
        builder.addCase(getProducts.fulfilled, function (previousState, action) {
            console.log("data fullfilled");
        previousState.data = action.payload,
        previousState.isLoading = false,
        previousState.isError = false
        })
        builder.addCase(getProducts.pending, function (previousState, action) {
            console.log("data pending");
                  previousState.data = [],
        previousState.isLoading = true,
        previousState.isError = false

        })
        builder.addCase(getProducts.rejected, function (previousState, action) {
            console.log("data rejected");
                  previousState.data = [],
        previousState.isLoading = false,
        previousState.isError = true

        })
    }
})

export const productsReducer = products.reducer
