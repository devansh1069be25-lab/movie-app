import { createSlice } from "@reduxjs/toolkit";

const LeaveSlice = createSlice({
    name: "Leave",
    initialState: {
        remainingLeave: 12,
    },
    reducers: {

        applyLeave: (state) => {
            if (state.remainingLeave >0) {
                state.remainingLeave -= 1;

            }
        },
        cancelLeave: (state) => {
            if (state.remainingLeave <12) {
                state.remainingLeave += 1;
            }
        },
    }
});
export const {
    applyLeave,
    cancelLeave,
} = LeaveSlice.actions;
export default LeaveSlice.reducer;