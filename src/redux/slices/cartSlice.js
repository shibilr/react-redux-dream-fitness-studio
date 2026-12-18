import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: []
};

const cartSlice = createSlice({

    name: "cart",

    initialState,

    reducers: {

        // Add product to cart
        addToCart: (state, action) => {

            const product = action.payload;

            const existingProduct = state.cartItems.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                state.cartItems.push({
                    ...product,
                    quantity: 1
                });

            }

        },

        // Increase quantity
        increaseQuantity: (state, action) => {

            const product = state.cartItems.find(
                (item) => item.id === action.payload
            );

            if (product) {
                product.quantity += 1;
            }

        },

        // Decrease quantity
        decreaseQuantity: (state, action) => {

            const product = state.cartItems.find(
                (item) => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity -= 1;
            }

        },

        // Remove product
        removeFromCart: (state, action) => {

            state.cartItems = state.cartItems.filter(
                (item) => item.id !== action.payload
            );

        },

        // Clear entire cart
        clearCart: (state) => {

            state.cartItems = [];

        }

    }

});

// Export actions
export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions;
// Export reducer
export default cartSlice.reducer;