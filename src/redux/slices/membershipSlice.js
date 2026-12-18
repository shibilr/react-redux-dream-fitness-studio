import { createSlice } from "@reduxjs/toolkit";

const membershipSlice = createSlice({
    name: "membership",

    initialState: {
        selectedPlan: null
    },

    reducers: {
        selectMembership: (state, action) => {
            state.selectedPlan = action.payload;
        },

        cancelMembership: (state) => {
            state.selectedPlan = null;
        }
    }
});

export const { selectMembership, cancelMembership } =
    membershipSlice.actions;

export default membershipSlice.reducer;