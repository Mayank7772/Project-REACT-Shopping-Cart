import React from 'react'
import { NavLink } from 'react-router-dom'
import  cart from '../images/cart.png'
const Navbar = () => {
  return (
    <div className='flex justify-around  p-2 box-border bg-red-300'>

      <div>
        <NavLink to={'/'}>
          Shopping
        </NavLink>
      </div>

      <div className='flex justify-around gap-3'>
        <div>
          <NavLink to={'/'}>
            Home
          </NavLink>
        </div>

        <div>
          <NavLink to={'/cart'}>
            <span class="flex gap-1">
               cart
              <img 
              className='bg-red-300'
              src={cart}/>
              
            </span>
          </NavLink>
        </div>
      </div>

    </div>
  )
}

export default Navbar
