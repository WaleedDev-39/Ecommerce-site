

import Products from '../../productsContent.js'
import { createSlice } from '@reduxjs/toolkit';


const initialState = {
    items: Products,
    filteredItems: Products,
    searchTerm: "",
    selectedCategory: "All",
};

//Search product and category code
const filteredProducts = (state) => {
    return state.items.filter((product) => {
        const matchSearch = product.title.toLowerCase().includes(state.searchTerm.toLowerCase());
        const matchCategory = state.selectedCategory === "All" || product.category === state.selectedCategory;
        return matchSearch && matchCategory;
    })
}


const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
            state.filteredItems = filteredProducts(state);
        },

        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload;
            state.filteredItems = filteredProducts(state);
        }
    }
})

export const {setSearchTerm, setSelectedCategory} = productSlice.actions;
export default productSlice.reducer;