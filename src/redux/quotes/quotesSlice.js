import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "https://dummyjson.com/quotes";

export const getQuotes = createAsyncThunk(
    "fetch/quotes",
    async (_, {rejectWithValue}) => {
        try {
            const res = await axios.get(API)
            return res.data.quotes
        } catch (error) {
            return rejectWithValue(error.message || "not found")
        }
    }
)

const quotesSlice = createSlice({
    name: "quotes",
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getQuotes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getQuotes.fulfilled, (state, action) =>{
                state.loading = false;
                state.list = action.payload
            })
            .addCase(getQuotes.rejected, (state, action) =>{
                state.loading = false;
                state.error = action.payload
            })
    }
})

export default quotesSlice.reducer