// commentsReducer.js

// import redux toolkit methods here
import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = { comments: [], isLoading: false, error: null };

const commentSlice = createSlice({
    name: "comments",
    initialState: INITIAL_STATE,
    reducers:{
        fetchStart(state){
            state.isLoading = true;
            state.error = null;
        },
        fetchSuccess(state, action){
            state.comments = action.payload;
            state.isLoading = false;
            state.error = null;
        },
        fetchError(state, action){
            state.comments = [];
            state.isLoading = false;
            state.error = action.payload;
        }
    }
})

// define comments reducer function here
export const commentsReducer = commentSlice.reducer


// export the comments reducer function and action creators here
export const { fetchStart, fetchSuccess, fetchError } = commentSlice.actions;

// export the comments selector function here

export const commentsSelector = (state) => state.comments;



