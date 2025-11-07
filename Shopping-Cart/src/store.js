import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cartSlice'
import productReducer from './features/sliceProduct'


export default configureStore({
  reducer: {
    cart : cartReducer,
    product : productReducer
  },
})