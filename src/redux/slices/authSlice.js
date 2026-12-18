import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",

    initialState: {
        users: [],
        currentUser: null,
        isLoggedIn: false
    },

    reducers: {

        // Register User
        registerUser: (state, action) => {
            state.users.push(action.payload);
        },

        // Login User
        loginUser: (state, action) => {
            const user = state.users.find(
                (item) =>
                    item.email === action.payload.email &&
                    item.password === action.payload.password
            );

            if (user) {
                state.currentUser = {
                    name: user.name,
                    email: user.email
                };

                state.isLoggedIn = true;
            }
        },

        // Logout User
        logoutUser: (state) => {
            state.currentUser = null;
            state.isLoggedIn = false;
        }

    }
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;