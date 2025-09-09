import { createSlice } from "@reduxjs/toolkit";


const counterSlice = createSlice({
    name: "timer",
    initialState: {
        timer: 0,
        color: ""
    },
    reducers: {
        addTimer: (state) => {
            state.timer += 1
        },

        oddTimer: (state) => {
            if(state.timer > 0){
                state.timer -= 1
            }
        },

        sendText: (state,action) => {
            state.color = action.payload
            
        }
    }
})

export const {addTimer, sendText} = counterSlice.actions;
export default counterSlice.reducer