// import { configureStore } from "@reduxjs/toolkit";
// import { counterSlice } from "../features/counter/counterSlice";

// export const store = configureStore({reducer: { 
//   counter : counterSlice.reducer
//  },

// });  

import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})