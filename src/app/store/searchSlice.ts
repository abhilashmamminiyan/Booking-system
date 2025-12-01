import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    date: "",
    persons:'' ,
    searchText: ""
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setDate:(state, action) =>{
            state.date = action.payload;
        },
        setPerson: (state, action)=>{
            state.persons = action.payload;
        },
        setSearchText: (state, action)=>{
            state.searchText = action.payload;
        },
        resetFilters: (state)=>{
            state.date = '',
            state.persons = '',
            state.searchText = ''
        },
     }
});

export const { setDate, setPerson, setSearchText, resetFilters } = searchSlice.actions;
export default searchSlice.reducer