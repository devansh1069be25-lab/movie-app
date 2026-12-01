// import {configureStore } from "@reduxjs/toolkit";
// import LeaveReducer from "./LeaveSlice";

// export const store =configureStore({
//     reducer:{
//         ave:LeaveReducer,
//     }
// })
import { configureStore } from "@reduxjs/toolkit";
import LeaveReducer from "./createSlice";

export const store = configureStore({
    reducer:{
        Leave:LeaveReducer,
    }
});