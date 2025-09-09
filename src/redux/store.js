import { configureStore } from "@reduxjs/toolkit";
import countReducer from "./counter/countSlice"
import quotesReducer from "./quotes/quotesSlice"

const myStore = configureStore({
    reducer: {
        count: countReducer,
        active: quotesReducer
    }
})


export default myStore