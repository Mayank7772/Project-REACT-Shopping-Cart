import { createSlice } from '@reduxjs/toolkit'

export const cartSlice = createSlice(
  {
  name:'cart',
  initialState: {
    items : [],
  },
  reducers: {
  addToCart: (state, action) => {

    const item = state.items.find((i)=>(i.id===action.payload.id));
    if(item){
      item.quantity+=1;
    }else{
      state.items.push(action.payload);
    }

  },
  removeFromCart: (state, action) => {
    const updatedItems = state.items.filter((item) => item.id !==action.payload);    
    state.items=updatedItems;
    
  },
  increaseQuantity: (state, action) => {
    const item = state.items.find((i)=>(i.id===action.payload));
    if(item){
      item.quantity+=1;
    }
  },
  decreaseQuantity: (state, action) => {
    const item = state.items.find((i)=>(i.id===action.payload));
    if(item.quantity===1){
      const updatedItems = state.items.filter((item) => item.id !==action.payload);    
      state.items=updatedItems;
    }else{
      item.quantity-=1;
    }
  },
  }
}
)

// Action creators are generated for each case reducer function
export const { addToCart,removeFromCart,increaseQuantity,decreaseQuantity } = cartSlice.actions

export default cartSlice.reducer