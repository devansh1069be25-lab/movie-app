import { createSlice } from "@reduxjs/toolkit";
const leaveSlice = createSlice({
    name:"leave",
    initialState:{
        remainingLeaves:12,

    },
   reducers: {
     applyLeave:(state)=>{
        if(state.remainingLeaves>0){
            state.remainingLeaves-=1;
        }},

        cancelLeave:(state)=>{
            if(state.remainingLeaves<12){
            state.remainingLeaves+=1;}
        },
     
    },
});
export const{
    applyLeave,
    cancelLeave
} = leaveSlice.actions;
export default leaveSlice.reducer;

// import { createSlice } from "@reduxjs/toolkit";

// const leaveSlice = createSlice({
//     name:"leave",
//     initialState:{
//         remainingLeaves:12,

//     },
//     reducers:{
//         applyleave:(state)=>{
//             if(state.remainingLeaves>0){
//              state.remainingLeaves-=1;   
//             }
            
//         },
//         cancelleave:(state)=>{
//             if(state.remainingLeaves<12){
//                 stateremainingLeaves+=1;
//             }
//         },
      

//     }
// });
// export const{
//     applyleave,
//     cancelleave,
// }=leaveSlice.actions;
// export default leaveSlice.reducer;