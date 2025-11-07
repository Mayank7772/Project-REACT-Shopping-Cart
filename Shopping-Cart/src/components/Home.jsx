import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import  {addToCart}  from '../features/cartSlice';
const Home = () => {
    const products = useSelector((state)=>(state.product.items))
    const dispatch = useDispatch();
    function handleClick(item){
        const curr = {
            id:item.id,
            title:item.title, 
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, ex.", 
            price:item.price,
            img:item.img,
            quantity:1
        }
        
        dispatch(addToCart(curr));
    }

  return (
    <div className='grid grid-flow-col auto-rows-fr gap-4 '>

     {products.map((item)=>(

        <div
        key={item.id} 
        className='flex flex-col border p-4 w-[200px] h-[320px]'>
            <img src={item.image} alt={item.title} className="h-[150px] w-full object-cover" />
            <button onClick={() => handleClick(item)}>
            <span  
            class="material-symbols-outlined bg-red-400 w-7 rounded-xl ">add</span>
            </button>
            <div className="flex flex-col mt-2">
                <span className="font-bold">{item.title}</span>
                <span className="text-sm text-gray-500">{item.description}</span>
            </div>
            <div className="mt-auto text-lg font-semibold">${item.price}</div>

        </div>
     ))}

    </div>
  )
}

export default Home
