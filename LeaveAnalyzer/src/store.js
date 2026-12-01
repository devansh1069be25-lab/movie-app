import { configureStore } from "@reduxjs/toolkit";
import leaveReducer from "./leaveSlice";

export const store = configureStore({
reducer:{
    leave:leaveReducer,
},
});

// import { configureStore } from "@reduxjs/toolkit";
// import leaveReducer from "./leaveSlice";
//  export const store = configureStore({
//     reducer:{
//         leave:leaveReducer,
//     },
//  }); 