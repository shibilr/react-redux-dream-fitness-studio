import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import membershipReducer from "./slices/membershipSlice";
import authReducer from "./slices/authSlice";


// Load Cart
const loadCart = () => {
    try {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch {
        return [];
    }
};

// Load Membership
const loadMembership = () => {
    try {
        const savedMembership = localStorage.getItem("selectedMembership");
        return savedMembership ? JSON.parse(savedMembership) : null;
    } catch {
        return null;
    }
};


// Load Authentication
const loadAuth = () => {
    try {
        const savedAuth = localStorage.getItem("authData");

        return savedAuth
            ? JSON.parse(savedAuth)
            : {
                users: [],
                currentUser: null,
                isLoggedIn: false
            };

    } catch {
        return {
            users: [],
            currentUser: null,
            isLoggedIn: false
        };
    }
};


// Redux Store
const store = configureStore({

    reducer: {
        cart: cartReducer,
        membership: membershipReducer,
        auth: authReducer
    },

    preloadedState: {

        cart: {
            cartItems: loadCart()
        },

        membership: {
            selectedPlan: loadMembership()
        },

        auth: loadAuth()

    }

});


// Save Redux Data
store.subscribe(() => {

    const state = store.getState();

    try {

        localStorage.setItem(
            "cartItems",
            JSON.stringify(state.cart.cartItems)
        );

        localStorage.setItem(
            "selectedMembership",
            JSON.stringify(state.membership.selectedPlan)
        );

        localStorage.setItem(
            "authData",
            JSON.stringify(state.auth)
        );

    } catch (error) {
        console.error("LocalStorage error:", error);
    }

});

export default store;