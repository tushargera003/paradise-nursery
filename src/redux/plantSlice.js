import { createSlice } from '@reduxjs/toolkit';

const plantSlice = createSlice({
    name: 'plant',
    initialState: {
        cart: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.cart.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1; // Increase quantity if item already exists
            } else {
                state.cart.push({ ...action.payload, quantity: 1 }); // Add new item with quantity
            }
        },
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter(item => item.id !== action.payload); // Remove item from cart
        },
        increaseQuantity: (state, action) => {
            const existingItem = state.cart.find(item => item.id === action.payload);
            if (existingItem) {
                existingItem.quantity += 1; // Increase quantity
            }
        },
        decreaseQuantity: (state, action) => {
            const existingItem = state.cart.find(item => item.id === action.payload);
            if (existingItem && existingItem.quantity > 1) {
                existingItem.quantity -= 1; // Decrease quantity
            } else {
                state.cart = state.cart.filter(item => item.id !== action.payload); // Remove item if quantity is 1
            }
        },
    },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = plantSlice.actions;
export default plantSlice.reducer;
